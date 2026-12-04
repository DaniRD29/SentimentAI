# SentimentAI

Aplicación web interactiva que predice la emoción de una frase mediante una red neuronal entrenada con TensorFlow/Keras. Incluye un frontend en React + Vite + Tailwind CSS con estética oscura inspirada en **Trench**, y un backend en FastAPI que carga el modelo y expone la predicción.

Emociones soportadas por el modelo: **Alegría**, **Enojo** y **Tristeza**.

---

## 1. Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | React 19 + Vite 8 |
| Estilos | Tailwind CSS 4 |
| Iconos | lucide-react |
| Linting | Oxlint |
| Backend | Python 3.12 + FastAPI + Uvicorn |
| Modelo | TensorFlow 2.22 / Keras (`.keras`) |

## 2. Requisitos previos

- **Node.js** `^20.19.0` o `>=22.12.0` (requisito de Vite 8). Recomendado Node 22 LTS.
- **npm** 10 o superior.
- **Python 3.12** (TensorFlow 2.22 no está disponible para Python 3.14).

Instalar Python 3.12 en Windows con winget:

```powershell
winget install --id Python.Python.3.12 -e --source winget
py -3.12 --version
```

Comprobar Node:

```bash
node --version
npm --version
```

---

## 3. Ejecutar el proyecto en local

### Opción rápida: usar la aplicación publicada

Abre [https://sentiment-ai-ruby.vercel.app/](https://sentiment-ai-ruby.vercel.app/) en el navegador. No necesitas clonar el repositorio ni instalar dependencias.

### Ejecutar en tu computadora

La ejecución local necesita **dos procesos al mismo tiempo**: el backend (API + modelo) y el frontend (interfaz). En Windows, abre dos terminales de PowerShell.

Clona el repositorio desde la carpeta donde quieras guardar el proyecto:

```powershell
git clone https://github.com/DaniRD29/SentimentAI.git
cd SentimentAI
```

Si ya lo clonaste, abre una terminal en la carpeta `SentimentAI` y continúa con los pasos siguientes.

#### Terminal 1: backend (FastAPI)

Desde la carpeta raíz `SentimentAI`, ejecuta:

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Deja esta terminal abierta mientras uses la aplicación. La API estará disponible en `http://localhost:8000`; su documentación interactiva está en `http://localhost:8000/docs`.

Para macOS/Linux, activa el entorno con `source .venv/bin/activate` en lugar de `.\.venv\Scripts\Activate.ps1`.

#### Terminal 2: frontend (React + Vite)

Abre otra terminal en la carpeta raíz `SentimentAI` (no dentro de `backend`) y ejecuta:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Abre la URL que imprime Vite, normalmente `http://localhost:5173`. El archivo `.env.local` configura el frontend para conectarse al backend local en `http://localhost:8000`; si modificas esa URL, reinicia `npm run dev`.

En macOS/Linux, sustituye el comando para copiar la configuración por `cp .env.example .env.local`.

Para detener los servicios, pulsa `Ctrl+C` en cada terminal.

Si solo ejecutas `npm run dev`, se iniciará la interfaz, pero el análisis local necesitará que el backend también esté ejecutándose.

### Scripts del frontend

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con HMR. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la build de producción. |
| `npm run lint` | Ejecuta Oxlint. |

---

## 4. Estructura del proyecto

```text
SentimentAI/
├─ index.html
├─ package.json
├─ vite.config.js
├─ .env.example                  # Plantilla; copiar como .env.local
├─ .env.local                    # VITE_API_URL (no se sube a git)
├─ public/favicon.svg
├─ src/
│  ├─ App.jsx
│  ├─ index.css                  # Tailwind + tokens de diseño Trench
│  ├─ config/
│  │  ├─ app.js
│  │  └─ emotions.js             # Alegría, Enojo, Tristeza
│  ├─ data/examples.js
│  ├─ services/sentimentApi.js   # fetch al backend
│  ├─ hooks/useSentimentAnalysis.js
│  ├─ lib/cn.js
│  └─ components/
│     ├─ analysis/               # Formulario, contador, ejemplos, carga
│     ├─ brand/                  # Logo CSS y cinta animada
│     ├─ history/                # Historial de análisis
│     ├─ layout/                 # Header y footer
│     ├─ result/                 # Resultado, emoción y barras
│     └─ ui/                     # Button, Card, Alert
└─ backend/
   ├─ main.py                    # API FastAPI (/health, /predict)
   ├─ preprocessing.py           # Limpieza idéntica al entrenamiento
   ├─ requirements.txt
   ├─ .venv/                     # Entorno virtual (no se sube a git)
   └─ model/
      ├─ modelo_emociones.keras
      ├─ tokenizer.json
      └─ config.json
```

---

## 5. Modelo

### 5.1 Archivos

El backend carga estos archivos desde `backend/model/`:

- `modelo_emociones.keras`: red neuronal entrenada.
- `tokenizer.json`: tokenizer de Keras (`Tokenizer.to_json()`).
- `config.json`: vocabulario, longitud de secuencia, etiquetas y stopwords.

Arquitectura del modelo:

```text
Input(30) → Embedding(3000, 32) → SpatialDropout1D(0.5)
→ Conv1D(64, kernel 3, relu, same) → MaxPooling1D(2)
→ Bidirectional(GRU 32, dropout 0.3)
→ Dense(32, relu, L2 1e-3) → Dropout(0.5)
→ Dense(3, softmax)
```

### 5.2 Etiquetas

El orden de las clases es alfabético y **no debe cambiarse**:

| Índice | Etiqueta |
| --- | --- |
| 0 | `alegria` |
| 1 | `enojo` |
| 2 | `tristeza` |

`config.json` lo expone así:

```json
"nombres_sentimientos": {
  "0": "alegria",
  "1": "enojo",
  "2": "tristeza"
}
```

### 5.3 Preprocesado (crítico)

El modelo solo entiende secuencias de tokens. El tokenizer se entrenó con texto **limpiado**, por lo que el backend aplica exactamente la misma limpieza en `backend/preprocessing.py`:

```python
tabla_tildes = str.maketrans('áéíóúü', 'aeiouu')

def limpiar_texto(texto, stop_words_es):
    texto = str(texto).lower()
    texto = re.sub(r'\[name\]', ' ', texto)
    texto = re.sub(r'https?://\S+|www\.\S+', ' ', texto)
    texto = re.sub(r'@[a-z0-9_ñ]+', ' ', texto)
    texto = texto.translate(tabla_tildes)
    texto = re.sub(r'[^a-zñ\s]', ' ', texto)
    palabras = texto.split()
    return ' '.join(p for p in palabras if p not in stop_words_es)
```

Luego: `texts_to_sequences` → `pad_sequences(max_length=30, padding='post', truncating='post')` → `model.predict`.

No modifiques este orden: quitar acentos conservando la `ñ`, eliminar puntuación/números/emojis y filtrar `stop_words_es` antes de tokenizar es lo que hace fiable la predicción.

---

## 6. API

### `GET /health`

```bash
curl http://localhost:8000/health
```

```json
{
  "status": "ok",
  "model": "modelo_emociones.keras",
  "vocab_size": 3000,
  "max_length": 40,
  "emotions": ["alegria", "enojo", "tristeza"]
}
```

### `POST /predict`

```bash
curl -X POST http://localhost:8000/predict ^
  -H "Content-Type: application/json" ^
  -d "{\"text\": \"Me siento muy feliz y agradecido\"}"
```

En macOS/Linux usa `\` en lugar de `^`.

Respuesta (porcentajes de 0 a 100):

```json
{
  "emotion": "alegria",
  "confidence": 96.07,
  "probabilities": {
    "alegria": 96.07,
    "enojo": 3.77,
    "tristeza": 0.16
  },
  "timestamp": "2026-12-03T05:26:08.552678+00:00"
}
```

El frontend consume exactamente este contrato desde `src/services/sentimentApi.js`.

---

## 7. CORS

Por defecto el backend acepta peticiones desde `http://localhost:5173` y `http://localhost:4173` (más sus variantes `127.0.0.1`).

Para añadir otros orígenes (por ejemplo, el dominio de Vercel) usa la variable de entorno `CORS_ORIGINS` con valores separados por coma:

```bash
CORS_ORIGINS=https://mi-frontend.vercel.app uvicorn main:app --port 8000
```

---

## 8. Despliegue

### Orden recomendado

1. Desplegar el **backend en Render** y obtener su URL pública.
2. Desplegar el **frontend en Vercel** con `VITE_API_URL` apuntando al backend.
3. Añadir el dominio de Vercel a `CORS_ORIGINS` en Render.

### 8.1 Backend en Render

El repositorio incluye `render.yaml` (Blueprint) y `backend/.python-version`.

**Opción Blueprint (automática):**

1. En Render: **New → Blueprint**.
2. Conecta el repositorio `DaniRD29/SentimentAI`.
3. Render detecta `render.yaml` y crea el servicio `sentimentai-api`.
4. Cuando lo pida, define `CORS_ORIGINS` (puedes dejarlo vacío y completarlo después).

**Opción manual:**

1. **New → Web Service** → conecta el repositorio.
2. Root Directory: `backend`.
3. Runtime: **Python 3**.
4. Build Command: `pip install -r requirements.txt`.
5. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`.
6. Health Check Path: `/health`.

Variables de entorno:

| Variable | Valor |
| --- | --- |
| `PYTHON_VERSION` | `3.12.10` (ya en `.python-version`) |
| `TF_CPP_MIN_LOG_LEVEL` | `3` |
| `CORS_ORIGINS` | Dominio de Vercel (se añade tras el primer deploy) |

Copia la URL pública del backend, por ejemplo `https://sentimentai-api.onrender.com`.

> TensorFlow consume bastante memoria. El plan gratuito (512 MB) puede no ser suficiente para cargar el modelo; si el servicio falla por memoria, cambia a un plan de 2 GB (Standard).

### 8.2 Frontend en Vercel

1. En Vercel: **Add New → Project → Import Git Repository** → `SentimentAI`.
2. Framework Preset: **Vite**.
3. Root Directory: `./`.
4. Build: `npm run build` · Output: `dist`.
5. Environment Variable: `VITE_API_URL` = URL del backend en Render.
6. **Deploy**.

Copia la URL del frontend (p. ej. `https://sentimentai.vercel.app`).

### 8.3 Cerrar CORS

En Render → servicio `sentimentai-api` → Environment:

```text
CORS_ORIGINS=https://sentimentai.vercel.app
```

Guarda y deja que Render redespliegue. A partir de ahí la web publicada podrá analizar frases.

Cada `git push` a `main` redespliega automáticamente frontend y backend (si tienen auto-deploy activo).

---

## 9. Solución de problemas

| Problema | Solución |
| --- | --- |
| Vite no arranca | Usa Node `^20.19.0` o `>=22.12.0`. |
| TensorFlow no instala | Debes usar Python 3.12 (no 3.14). |
| Error al cargar el `.keras` | Instala `tensorflow==2.22.0`, la versión con la que se validó el modelo. |
| El frontend muestra error de conexión | Verifica que el backend esté en `http://localhost:8000`. |
| Error de CORS | Añade el origen exacto en `CORS_ORIGINS`. |
| Las probabilidades no suman 100 | El modelo termina en `softmax`; revisa que no se altere la salida. |
| La emoción no coincide | Respeta el mapeo `0=alegria, 1=enojo, 2=tristeza`. |

---
