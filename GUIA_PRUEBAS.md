# 🧪 Guía de Pruebas Manuales - AI Text Formatter

Esta guía te ayudará a probar la aplicación manualmente paso a paso.

## 📋 Prerrequisitos

- Python 3.8+ instalado
- Node.js 18+ instalado
- API Key de OpenAI (obtener en https://platform.openai.com/api-keys)

---

## 🔧 Paso 1: Configurar el Backend

### 1.1. Crear entorno virtual

Abre una terminal en la raíz del proyecto y ejecuta:

```bash
cd backend
python -m venv venv
```

### 1.2. Activar el entorno virtual

**Windows:**
```bash
venv\Scripts\activate
```

**Linux/Mac:**
```bash
source venv/bin/activate
```

Deberías ver `(venv)` al inicio de tu prompt.

### 1.3. Instalar dependencias

```bash
pip install -r requirements.txt
```

### 1.4. Configurar variables de entorno

Crea un archivo `.env` en la carpeta `backend/`:

```bash
# En Windows PowerShell
New-Item -Path .env -ItemType File

# O simplemente crea el archivo manualmente
```

Edita el archivo `.env` y agrega:

```env
OPENAI_API_KEY=sk-tu-api-key-real-aqui
OPENAI_MODEL_NAME=gpt-4o-mini
```

**⚠️ IMPORTANTE:** Reemplaza `sk-tu-api-key-real-aqui` con tu API key real de OpenAI.

### 1.5. Iniciar el servidor backend

Asegúrate de estar en la carpeta `backend/` y que el entorno virtual esté activado:

```bash
uvicorn app.main:app --reload --port 8000
```

Deberías ver algo como:
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

### 1.6. Probar el backend (Terminal 1)

**Prueba 1: Endpoint de salud**

Abre otra terminal y ejecuta:

```bash
# Windows PowerShell
Invoke-WebRequest -Uri http://localhost:8000 -Method GET | Select-Object -ExpandProperty Content

# O con curl (si lo tienes instalado)
curl http://localhost:8000
```

Deberías recibir:
```json
{"name":"AI Text Formatter API","status":"ok","version":"1.0.0"}
```

**Prueba 2: Endpoint de formateo**

```bash
# Windows PowerShell
$body = @{
    text = "Hola, este es un texto de prueba"
    style = "Profesional"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:8000/format -Method POST -Body $body -ContentType "application/json" | Select-Object -ExpandProperty Content
```

O con curl:
```bash
curl -X POST http://localhost:8000/format \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"Hola, este es un texto de prueba\",\"style\":\"Profesional\"}"
```

Deberías recibir una respuesta JSON con el texto formateado.

**Prueba 3: Documentación interactiva**

Abre tu navegador y ve a:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

Desde Swagger UI puedes probar el endpoint `/format` directamente:
1. Haz clic en `POST /format`
2. Haz clic en "Try it out"
3. Modifica el JSON de ejemplo:
   ```json
   {
     "text": "Este es mi texto original que quiero formatear",
     "style": "Informal / cercano"
   }
   ```
4. Haz clic en "Execute"
5. Revisa la respuesta

---

## 🎨 Paso 2: Configurar el Frontend

### 2.1. Instalar dependencias

Abre una **nueva terminal** (mantén el backend corriendo) y ejecuta:

```bash
cd frontend
npm install
```

Esto instalará todas las dependencias de React, Vite, TypeScript y Tailwind.

### 2.2. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Deberías ver algo como:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 2.3. Abrir la aplicación

Abre tu navegador y ve a: **http://localhost:5173**

---

## ✅ Paso 3: Pruebas Manuales en el Frontend

### Prueba 1: Interfaz básica

1. ✅ Verifica que la página cargue correctamente
2. ✅ Deberías ver:
   - Título "AI Text Formatter"
   - Un textarea grande para el texto
   - Un selector de estilos
   - Un botón "Formatear Texto"

### Prueba 2: Formateo básico

1. **Escribe o pega un texto** en el textarea, por ejemplo:
   ```
   Hola, quiero que me ayudes con este proyecto. Necesito hacer una aplicación web.
   ```

2. **Selecciona un estilo** del dropdown, por ejemplo: "Profesional"

3. **Haz clic en "Formatear Texto"**

4. **Resultados esperados:**
   - El botón cambia a "Formateando..."
   - Aparece un mensaje de carga
   - Después de unos segundos, aparece el texto formateado
   - Deberías ver un botón "Copiar"

### Prueba 3: Botón Copiar

1. Después de formatear un texto
2. Haz clic en el botón "Copiar"
3. El botón debería cambiar a "✓ Copiado" por 2 segundos
4. Pega en un editor de texto para verificar que se copió correctamente

### Prueba 4: Diferentes estilos

Prueba cada uno de los estilos disponibles:

1. **Profesional** - Debería dar un tono formal y corporativo
2. **Informal / cercano** - Debería ser más casual y amigable
3. **Resumen corto** - Debería condensar el texto
4. **Estilo email formal** - Debería parecer un email profesional
5. **Estilo tweet** - Debería ser corto (máx. 280 caracteres)
6. **Bullet points** - Debería estar en formato de lista
7. **Storytelling / narrativo** - Debería tener un tono narrativo
8. **Motivacional** - Debería ser inspirador y energético

### Prueba 5: Historial

1. Formatea varios textos (al menos 3)
2. Al final de la página deberías ver una sección "Historial"
3. Deberías ver las últimas transformaciones (máximo 5)
4. Haz clic en una entrada del historial
5. **Resultado esperado:**
   - El texto original se carga en el textarea
   - El estilo se selecciona automáticamente
   - El resultado formateado se muestra

### Prueba 6: Validación de errores

**Prueba 6.1: Texto vacío**
1. Deja el textarea vacío
2. Haz clic en "Formatear Texto"
3. Deberías ver un mensaje de error: "Por favor, ingresa un texto para formatear"

**Prueba 6.2: Error de conexión**
1. Detén el servidor backend (Ctrl+C en la terminal del backend)
2. Intenta formatear un texto
3. Deberías ver un mensaje de error sobre la conexión

**Prueba 6.3: API Key inválida**
1. Si tu API key es inválida o no tienes créditos
2. Intenta formatear un texto
3. Deberías ver un mensaje de error del backend

### Prueba 7: Contador de caracteres

1. Escribe texto en el textarea
2. Verifica que aparezca el contador de caracteres debajo
3. El contador debería actualizarse mientras escribes

### Prueba 8: Responsive (opcional)

1. Abre las herramientas de desarrollador (F12)
2. Activa el modo responsive
3. Prueba en diferentes tamaños de pantalla (móvil, tablet, desktop)
4. Verifica que la interfaz se adapte correctamente

---

## 🐛 Solución de Problemas Comunes

### Error: "ModuleNotFoundError: No module named 'app'"

**Solución:** Asegúrate de ejecutar uvicorn desde la carpeta `backend/`:
```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

### Error: "OPENAI_API_KEY not found"

**Solución:** 
1. Verifica que el archivo `.env` esté en `backend/.env`
2. Verifica que tenga el formato correcto (sin espacios alrededor del `=`)
3. Reinicia el servidor después de crear/modificar el `.env`

### Error: CORS en el frontend

**Solución:** Verifica que el backend esté corriendo en `http://localhost:8000` y que el frontend esté en `http://localhost:5173`

### Error: "Cannot find module" en el frontend

**Solución:**
```bash
cd frontend
rm -rf node_modules  # o en Windows: rmdir /s node_modules
npm install
```

### El botón "Formatear Texto" está deshabilitado

**Solución:** Asegúrate de que haya texto en el textarea (aunque sea un espacio)

---

## 📊 Checklist de Pruebas

Marca cada prueba cuando la completes:

- [ ] Backend inicia correctamente
- [ ] Endpoint `/` responde correctamente
- [ ] Endpoint `/format` funciona desde Swagger
- [ ] Frontend inicia correctamente
- [ ] Interfaz se carga sin errores
- [ ] Formateo básico funciona
- [ ] Botón copiar funciona
- [ ] Historial se muestra correctamente
- [ ] Historial permite restaurar resultados
- [ ] Validación de texto vacío funciona
- [ ] Todos los estilos funcionan
- [ ] Mensajes de error se muestran correctamente
- [ ] Contador de caracteres funciona

---

## 🎯 Pruebas Avanzadas (Opcional)

### Prueba con texto largo

Pega un texto de varias páginas y prueba formatearlo en diferentes estilos.

### Prueba de rendimiento

Formatea varios textos rápidamente y verifica que el historial se mantenga correcto (máximo 5 elementos).

### Prueba de estilos específicos

- **Tweet**: Verifica que el resultado sea ≤ 280 caracteres
- **Bullet points**: Verifica que esté en formato de lista
- **Resumen corto**: Verifica que sea más corto que el original

---

¡Listo! Con estas pruebas deberías poder verificar que toda la aplicación funciona correctamente. 🚀

