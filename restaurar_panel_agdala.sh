#!/bin/bash
# =============================================================================
# SCRIPT DE RESTAURACIÓN - PANEL DE CINNAMON (barra de escritorio)
# Power by agdala 2026 - github.com/agdala10
#
# Aplica todos los ajustes del panel de Cinnamon tal como estaban respaldados.
# Al finalizar abre una ventana con la firma.
#
# Ejecutar:  bash restaurar_panel_agdala.sh   (o darle doble clic y ejecutar)
# Luego reinicia Cinnamon: Alt+F2, escribe: r, Enter
# =============================================================================
set -u

echo ">>> Aplicando configuración del panel de Cinnamon..."

# --- [1] Posición y apariencia del panel ---
gsettings set org.cinnamon panels-enabled "['1:0:bottom']"
gsettings set org.cinnamon panels-height "['1:42']"
gsettings set org.cinnamon panels-autohide "['1:false']"
gsettings set org.cinnamon panels-show-delay "['1:0']"
gsettings set org.cinnamon panels-hide-delay "['1:0']"
gsettings set org.cinnamon panel-scale-text-icons true

# --- [2] Tamaños de iconos y texto por zona (izquierda / centro / derecha) ---
gsettings set org.cinnamon panel-zone-icon-sizes '[{"panelId": 1, "left": 0, "center": 0, "right": 24}]'
gsettings set org.cinnamon panel-zone-symbolic-icon-sizes '[{"panelId": 1, "left": 28, "center": 28, "right": 16}]'
gsettings set org.cinnamon panel-zone-text-sizes '[{"panelId": 1, "left":0.0, "center":0.0, "right":0.0}]'

# --- [3] Applets activados y su orden (izquierda -> derecha) ---
gsettings set org.cinnamon enabled-applets "['panel1:left:0:menu@cinnamon.org:0', 'panel1:left:1:separator@cinnamon.org:1', 'panel1:left:2:grouped-window-list@cinnamon.org:2', 'panel1:right:0:systray@cinnamon.org:3', 'panel1:right:1:xapp-status@cinnamon.org:4', 'panel1:right:2:notifications@cinnamon.org:5', 'panel1:right:3:printers@cinnamon.org:6', 'panel1:right:4:removable-drives@cinnamon.org:7', 'panel1:right:5:keyboard@cinnamon.org:8', 'panel1:right:6:favorites@cinnamon.org:9', 'panel1:right:7:network@cinnamon.org:10', 'panel1:right:8:sound@cinnamon.org:11', 'panel1:right:9:power@cinnamon.org:12', 'panel1:right:10:calendar@cinnamon.org:13', 'panel1:right:11:cornerbar@cinnamon.org:14']"

# --- [4] Desklets (reloj / accesorios del escritorio) ---
gsettings set org.cinnamon enabled-desklets "['analog-clock@cobinja.de:0:1175:25']"
gsettings set org.cinnamon lock-desklets false

# --- [5] Otros ajustes ---
gsettings set org.cinnamon panel-edit-mode false
gsettings set org.cinnamon next-applet-id 15
gsettings set org.cinnamon applet-cache-updated 0

echo ""
echo "=================================================="
echo " ¡Cambios del panel aplicados!"
echo "=================================================="
echo ""
echo "Para que se vean, reinicia Cinnamon:"
echo "  1. Presiona Alt + F2"
echo "  2. Escribe: r"
echo "  3. Presiona Enter"
echo "   (o cierra sesión y vuelve a entrar)"
echo ""

# --- Ventana final con firma ---
zenity --info \
  --title="Power by agdala 2026" \
  --text="Panel de Cinnamon restaurado correctamente.\n\nPower by agdala 2026\nVisita: github.com/agdala10" \
  --width=450 \
  --height=200

echo ">>> Listo. Ventana mostrada."