# Script para subir el proyecto a GitHub
# Ejecuta: .\subir-github.ps1

Write-Host "🚀 Preparando proyecto para GitHub..." -ForegroundColor Cyan
Write-Host ""

# Verificar que estamos en un repositorio git
if (-not (Test-Path .git)) {
    Write-Host "❌ Error: No se encontró un repositorio Git. Ejecuta 'git init' primero." -ForegroundColor Red
    exit 1
}

# Verificar estado
Write-Host "📊 Estado del repositorio:" -ForegroundColor Yellow
git status --short
Write-Host ""

# Verificar si hay cambios sin commitear
$status = git status --porcelain
if ($status) {
    Write-Host "⚠️  Hay cambios sin commitear. ¿Deseas hacer commit? (S/N)" -ForegroundColor Yellow
    $response = Read-Host
    if ($response -eq "S" -or $response -eq "s" -or $response -eq "Y" -or $response -eq "y") {
        Write-Host "💾 Haciendo commit..." -ForegroundColor Cyan
        git add .
        $commitMessage = Read-Host "Ingresa el mensaje del commit (o presiona Enter para usar el predeterminado)"
        if ([string]::IsNullOrWhiteSpace($commitMessage)) {
            $commitMessage = "Update: Cambios en el proyecto"
        }
        git commit -m $commitMessage
    }
}

# Verificar si ya existe un remote
$remoteExists = git remote | Select-String -Pattern "origin"
if ($remoteExists) {
    Write-Host ""
    Write-Host "ℹ️  Ya existe un remote 'origin'" -ForegroundColor Yellow
    $currentRemote = git remote get-url origin
    Write-Host "   URL actual: $currentRemote" -ForegroundColor Gray
    Write-Host ""
    Write-Host "¿Deseas cambiarlo? (S/N)" -ForegroundColor Yellow
    $response = Read-Host
    if ($response -eq "S" -or $response -eq "s") {
        git remote remove origin
        $remoteExists = $false
    }
}

# Si no existe remote, pedir la URL
if (-not $remoteExists) {
    Write-Host ""
    Write-Host "📝 Configuración del repositorio remoto" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Primero, crea el repositorio en GitHub:" -ForegroundColor Yellow
    Write-Host "1. Ve a https://github.com/new" -ForegroundColor White
    Write-Host "2. Nombre sugerido: ai-text-formatter-app" -ForegroundColor White
    Write-Host "3. Selecciona 'Public'" -ForegroundColor White
    Write-Host "4. NO marques 'Add a README'" -ForegroundColor White
    Write-Host "5. Haz clic en 'Create repository'" -ForegroundColor White
    Write-Host ""
    
    $repoUrl = Read-Host "Ingresa la URL de tu repositorio (ej: https://github.com/usuario/ai-text-formatter-app.git)"
    
    if ([string]::IsNullOrWhiteSpace($repoUrl)) {
        Write-Host "❌ URL no proporcionada. Saliendo..." -ForegroundColor Red
        exit 1
    }
    
    Write-Host ""
    Write-Host "🔗 Agregando remote..." -ForegroundColor Cyan
    git remote add origin $repoUrl
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Error al agregar remote" -ForegroundColor Red
        exit 1
    }
}

# Verificar rama
$currentBranch = git branch --show-current
Write-Host ""
Write-Host "🌿 Rama actual: $currentBranch" -ForegroundColor Cyan

if ($currentBranch -ne "main" -and $currentBranch -ne "master") {
    Write-Host "🔄 Cambiando a rama 'main'..." -ForegroundColor Cyan
    git branch -M main
    $currentBranch = "main"
}

# Mostrar resumen
Write-Host ""
Write-Host "=" * 60 -ForegroundColor Cyan
Write-Host "📋 RESUMEN" -ForegroundColor Cyan
Write-Host "=" * 60 -ForegroundColor Cyan
Write-Host "Rama: $currentBranch" -ForegroundColor White
Write-Host "Remote: $(git remote get-url origin)" -ForegroundColor White
Write-Host ""
Write-Host "✅ Todo listo para subir!" -ForegroundColor Green
Write-Host ""
Write-Host "Para subir el código, ejecuta:" -ForegroundColor Yellow
Write-Host "  git push -u origin $currentBranch" -ForegroundColor White
Write-Host ""
Write-Host "¿Deseas subir ahora? (S/N)" -ForegroundColor Yellow
$response = Read-Host

if ($response -eq "S" -or $response -eq "s" -or $response -eq "Y" -or $response -eq "y") {
    Write-Host ""
    Write-Host "🚀 Subiendo código a GitHub..." -ForegroundColor Cyan
    git push -u origin $currentBranch
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "🎉 ¡Proyecto subido exitosamente a GitHub!" -ForegroundColor Green
        $repoUrl = git remote get-url origin
        $repoUrl = $repoUrl -replace '\.git$', ''
        Write-Host "🌐 URL: $repoUrl" -ForegroundColor Cyan
    } else {
        Write-Host ""
        Write-Host "❌ Error al subir. Verifica:" -ForegroundColor Red
        Write-Host "   - Que el repositorio exista en GitHub" -ForegroundColor Yellow
        Write-Host "   - Que tengas permisos de escritura" -ForegroundColor Yellow
        Write-Host "   - Tu autenticación (usuario/token)" -ForegroundColor Yellow
    }
} else {
    Write-Host ""
    Write-Host "ℹ️  Puedes subir el código más tarde con:" -ForegroundColor Yellow
    Write-Host "   git push -u origin $currentBranch" -ForegroundColor White
}

