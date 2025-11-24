# 🚀 Cómo Subir el Proyecto a GitHub

Este proyecto ya está preparado con Git. Sigue estos pasos para subirlo a GitHub.

## 📋 Opción 1: Usando la Interfaz Web de GitHub (Más Fácil)

### Paso 1: Crear el Repositorio en GitHub

1. Ve a [GitHub.com](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** en la esquina superior derecha
3. Selecciona **"New repository"**
4. Completa el formulario:
   - **Repository name**: `ai-text-formatter-app` (o el nombre que prefieras)
   - **Description**: `Aplicación web para formatear texto con IA usando FastAPI y React`
   - **Visibility**: Selecciona **Public** ✅
   - **NO marques** "Add a README file" (ya tenemos uno)
   - **NO marques** "Add .gitignore" (ya tenemos uno)
   - **NO marques** "Choose a license"
5. Haz clic en **"Create repository"**

### Paso 2: Conectar y Subir el Código

Después de crear el repositorio, GitHub te mostrará instrucciones. Ejecuta estos comandos en tu terminal (ya en la carpeta del proyecto):

```bash
# Agregar el remote (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/ai-text-formatter-app.git

# Cambiar a la rama main (si es necesario)
git branch -M main

# Subir el código
git push -u origin main
```

**Ejemplo real:**
```bash
git remote add origin https://github.com/antonio-pire/ai-text-formatter-app.git
git branch -M main
git push -u origin main
```

---

## 📋 Opción 2: Usando GitHub CLI (Si lo instalas)

Si prefieres usar la línea de comandos, puedes instalar GitHub CLI:

### Instalar GitHub CLI

1. Descarga desde: https://cli.github.com/
2. O con winget (Windows):
   ```bash
   winget install --id GitHub.cli
   ```

### Autenticarse

```bash
gh auth login
```

### Crear y Subir el Repositorio

```bash
# Crear repositorio público y subir código
gh repo create ai-text-formatter-app --public --source=. --remote=origin --push
```

---

## ✅ Verificación

Después de subir, verifica que todo esté correcto:

1. Ve a tu repositorio en GitHub: `https://github.com/TU_USUARIO/ai-text-formatter-app`
2. Verifica que todos los archivos estén presentes
3. Verifica que el README se muestre correctamente
4. Verifica que el .gitignore esté funcionando (no deberían aparecer `node_modules`, `venv`, etc.)

---

## 🎨 Mejoras Opcionales para GitHub

### Agregar Topics (Etiquetas)

En la página de tu repositorio, haz clic en el engranaje ⚙️ junto a "About" y agrega topics:
- `fastapi`
- `react`
- `typescript`
- `openai`
- `tailwindcss`
- `fullstack`
- `ai`
- `text-formatter`

### Agregar Descripción

En la misma sección "About", agrega una descripción:
```
Aplicación web minimalista para formatear texto con IA usando FastAPI, React y OpenAI
```

### Agregar Website (si tienes deploy)

Si despliegas la aplicación, agrega la URL en "Website"

---

## 📝 Comandos Útiles para Futuros Cambios

```bash
# Ver estado de cambios
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir cambios
git push
```

---

## 🆘 Solución de Problemas

### Error: "remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/ai-text-formatter-app.git
```

### Error: "failed to push some refs"

```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Error de autenticación

Si te pide usuario y contraseña, usa un **Personal Access Token**:
1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Genera un nuevo token con permisos `repo`
3. Úsalo como contraseña cuando Git lo pida

---

¡Listo! Tu proyecto estará en GitHub y visible para todo el mundo. 🎉

