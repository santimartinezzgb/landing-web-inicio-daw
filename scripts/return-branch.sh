# 1. Trae la información más reciente del repositorio remoto sin fusionar nada
git fetch origin

# 2. Resetea tu rama actual al estado exacto de la rama remota
# (Sustituye 'main' por el nombre de tu rama si estás en otra, ej. 'devel' o 'master')
git reset --hard origin/rama-santi

# 3. (Opcional) Limpia archivos o carpetas nuevas no rastreadas que hayas creado
git clean -fd