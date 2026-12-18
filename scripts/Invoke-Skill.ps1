<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-literature-review-synthesis.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-literature-review-synthesis'
)

$ErrorActionPreference = 'Stop'
$SkillId = '451'
$SkillSlug = 'res-literature-review-synthesis'
$RepoUrl = 'https://github.com/vbc-official/res-literature-review-synthesis.git'

$RequiredInputs = @(
    @{ Field = 'Research Question'; Detail = 'Focused PICO, SPIDER, or scoping question defining the phenomenon, population, or system under review.' },
    @{ Field = 'Source Corpus'; Detail = 'List of papers, preprints, technical reports, or search queries/databases to screen and extract.' },
    @{ Field = 'Inclusion & Exclusion Criteria'; Detail = 'Publication window, methodology types, language, and minimum quality bar.' },
    @{ Field = 'Target Output Format'; Detail = 'Intended deliverable such as an evidence matrix, narrative synthesis, or executive gap report.' }
)
$Checklist = @(
    'Completed PRISMA-style screening log with inclusion/exclusion counts.',
    'Cross-source evidence extraction matrix with full citations and quality ratings.',
    'Thematic synthesis narrative highlighting consensus, contradictions, and boundary conditions.',
    'Prioritized list of research gaps and actionable next questions.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structured Literature Review and Cross-Source Evidence Synthesis'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
