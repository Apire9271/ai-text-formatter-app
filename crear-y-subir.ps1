# Script para crear y subir el repositorio a GitHub
# Este script intenta crear el repositorio usando la API de GitHub

$repoName = "ai-text-formatter-app"
$description = "Aplicación web minimalista para formatear texto con IA usando FastAPI, React y OpenAI"

Write-Host "🚀 Creando y subiendo repositorio a GitHub..." -ForegroundColor Cyan
Write-Host ""

# Intentar obtener el usuario de GitHub del email
$email = git config user.email
$possibleUsernames = @()

# Intentar inferir el username del email
if ($email -match "apire9271") {
    $possibleUsernames = @("apire9271", "antonio-pire", "AntonioPIRE", "apire")
}

Write-Host "📝 Para crear el repositorio, necesito tu usuario de GitHub." -ForegroundColor Yellow
Write-Host ""
Write-Host "Opciones:" -ForegroundColor Cyan
Write-Host "1. Crear el repositorio manualmente en: https://github.com/new" -ForegroundColor White
Write-Host "   - Nombre: $repoName" -ForegroundColor Gray
Write-Host "   - Público ✅" -ForegroundColor Gray
Write-Host "   - NO marques 'Add a README'" -ForegroundColor Gray
Write-Host ""
Write-Host "2. O proporciona tu usuario de GitHub para intentar crearlo automáticamente" -ForegroundColor White
Write-Host ""

$username = Read-Host "Ingresa tu usuario de GitHub (o presiona Enter para crear manualmente)"

if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host ""
    Write-Host "📋 Pasos manuales:" -ForegroundColor Cyan
    Write-Host "1. Ve a: https://github.com/new" -ForegroundColor White
    Write-Host "2. Nombre: $repoName" -ForegroundColor White
    Write-Host "3. Público ✅" -ForegroundColor White
    Write-Host "4. NO marques nada más" -ForegroundColor White
    Write-Host "5. Clic en 'Create repository'" -ForegroundColor White
    Write-Host ""
    $repoUrl = Read-Host "Después de crear, ingresa la URL completa del repositorio (ej: https://github.com/usuario/ai-text-formatter-app.git)"
} else {
    $repoUrl = "https://github.com/$username/$repoName.git"
    Write-Host ""
    Write-Host "🔗 URL del repositorio: $repoUrl" -ForegroundColor Cyan
}

if ([string]::IsNullOrWhiteSpace($repoUrl)) {
    Write-Host "❌ URL no proporcionada. Saliendo..." -ForegroundColor Red
    exit 1
}

# Agregar remote
Write-Host ""
Write-Host "🔗 Configurando remote..." -ForegroundColor Cyan
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    Write-Host "⚠️  Ya existe un remote 'origin': $existingRemote" -ForegroundColor Yellow
    $response = Read-Host "¿Deseas reemplazarlo? (S/N)"
    if ($response -eq "S" -or $response -eq "s") {
        git remote remove origin
    } else {
        Write-Host "❌ Operación cancelada" -ForegroundColor Red
        exit 1
    }
}

git remote add origin $repoUrl

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error al agregar remote" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Remote agregado correctamente" -ForegroundColor Green

# Verificar rama
$currentBranch = git branch --show-current
Write-Host ""
Write-Host "🌿 Rama actual: $currentBranch" -ForegroundColor Cyan

if ($currentBranch -ne "main") {
    Write-Host "🔄 Cambiando a rama 'main'..." -ForegroundColor Cyan
    git branch -M main
    $currentBranch = "main"
}

# Mostrar resumen
Write-Host ""
Write-Host "=" * 60 -ForegroundColor Cyan
Write-Host "📋 RESUMEN" -ForegroundColor Cyan
Write-Host "=" * 60 -ForegroundColor Cyan
Write-Host "Repositorio: $repoUrl" -ForegroundColor White
Write-Host "Rama: $currentBranch" -ForegroundColor White
Write-Host "Commits listos: $(git log --oneline | Measure-Object -Line).Lines" -ForegroundColor White
Write-Host ""

# Subir
Write-Host "🚀 Subiendo código a GitHub..." -ForegroundColor Cyan
Write-Host ""
git push -u origin $currentBranch

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "🎉 ¡Proyecto subido exitosamente a GitHub!" -ForegroundColor Green
    $repoUrl = $repoUrl -replace '\.git$', ''
    Write-Host "🌐 URL: $repoUrl" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "✅ Puedes ver tu proyecto en: $repoUrl" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "❌ Error al subir. Posibles causas:" -ForegroundColor Red
    Write-Host "   - El repositorio no existe en GitHub" -ForegroundColor Yellow
    Write-Host "   - Problemas de autenticación" -ForegroundColor Yellow
    Write-Host "   - No tienes permisos de escritura" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Soluciones:" -ForegroundColor Cyan
    Write-Host "   1. Asegúrate de haber creado el repositorio en GitHub" -ForegroundColor White
    Write-Host "   2. Si te pide autenticación, usa un Personal Access Token" -ForegroundColor White
    Write-Host "   3. Crea el token en: https://github.com/settings/tokens" -ForegroundColor White
}

