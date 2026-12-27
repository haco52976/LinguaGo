<#
.SYNOPSIS
  Automated PostgreSQL Backup Script for LinguaGo (Production Ops)
.DESCRIPTION
  Creates a timestamped SQL dump from `linguago-postgres` container into `database/backups/`
  and prunes backups older than 14 days.
#>
param(
  [string]$Container = "linguago-postgres",
  [string]$DbUser = "linguago",
  [string]$DbName = "linguago",
  [int]$RetentionDays = 14
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$BackupDir = Join-Path $RepoRoot "database\backups"
if (-not (Test-Path $BackupDir)) {
  New-Item -ItemType Directory -Path $BackupDir | Out-Null
}

$Timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$OutFile = Join-Path $BackupDir "linguago_${Timestamp}.sql"

Write-Host "[BACKUP] Dumping $DbName from container $Container -> $OutFile"
docker exec $Container pg_dump -U $DbUser -d $DbName --clean --if-exists --no-owner | Out-File -FilePath $OutFile -Encoding utf8
if ($LASTEXITCODE -ne 0) {
  throw "pg_dump failed with exit code $LASTEXITCODE"
}

$SizeKB = [math]::Round((Get-Item $OutFile).Length / 1KB, 1)
Write-Host "[BACKUP] Completed successfully ($SizeKB KB)."

# Prune old backups beyond retention window
$Cutoff = (Get-Date).AddDays(-$RetentionDays)
Get-ChildItem -Path $BackupDir -Filter "linguago_*.sql" | Where-Object { $_.LastWriteTime -lt $Cutoff } | ForEach-Object {
  Remove-Item $_.FullName -Force
  Write-Host "[BACKUP] Pruned expired backup: $($_.Name)"
}
