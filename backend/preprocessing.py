"""Preprocesado de texto idéntico al usado durante el entrenamiento.

Debe mantenerse sincronizado con `limpiar_texto` del cuaderno
Practica_Analisis_Sentimientos.ipynb. Cualquier cambio aquí altera las
predicciones del modelo.
"""

import re

TABLA_TILDES = str.maketrans('áéíóúü', 'aeiouu')


def limpiar_texto(texto: str, stop_words_es: set[str]) -> str:
    texto = str(texto).lower()
    texto = re.sub(r'\[name\]', ' ', texto)
    texto = re.sub(r'https?://\S+|www\.\S+', ' ', texto)
    texto = re.sub(r'@[a-z0-9_ñ]+', ' ', texto)
    texto = texto.translate(TABLA_TILDES)
    texto = re.sub(r'[^a-zñ\s]', ' ', texto)
    palabras = texto.split()
    palabras_limpias = [palabra for palabra in palabras if palabra not in stop_words_es]
    return ' '.join(palabras_limpias)
