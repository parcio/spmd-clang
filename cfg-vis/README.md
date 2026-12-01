# CFG-Visualization

## Licensing

cfg-vis - A browser based visualization tool for SPMDClang's different CFG formats
Copyright (C) 2026-2026 Josefine Becker

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Lesser General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Lesser General Public License for more details.

You should have received a copy of the GNU Lesser General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.

## Usage

### German

(English Version below.)

Dieses Unterprojekt beinhaltet die Darstellung des Kontrollflusses eines C-Programms als interaktiven Graphen in einer Browseranwendung.

Voraussetzungen für die Nutzung der Kontrollflussgraphvisualisierung ist die Installation des Clang Compilers zzgl. des SPMD-Plugins (siehe ../spmd-plugin) sowie des Paketmanagers [npm](https://www.npmjs.com/). Außerdem muss der Quellcode des Programms, das man visualisieren möchte, vorhanden sein.

Bei erstmaliger Nutzung der Visualisierungsanwendung müssen die erforderlichen JavaScript-Bibliotheken installiert werden. Dafür folgendes im Anwendungsverzeichnis (in dem auch die `package.json`-Datei liegt) ausgeführt werden:
``` npm install ```

Bei wiederholter Nutzung sind diese Schritte notwendig, um einen Kontrollflusgraphen (und ggf. die dazugehörigen Prozessinformationen) darzustellen:

1. Das darzustellende Programm muss mittels des Clang-Compilers inkl. des Plugins kompiliert werden, um eine JSON-Ausgabedatei zu erzeugen. Im Arbeitsverzeichnis (wo das C-Programm liegt):
```MPICH_CC=clang mpicc -g -lm -fplugin=$SPMD_PLUGIN <programm-name>.c```
Es wird eine JSON-Datei mit der Benennung `<programm-name>_cfg.json` ausgegeben. Diese Datei beinhaltet alle Informationen zum Kontrollfluss des Programms. Im Falle eines prallelisierten Programms erzeugt das Plugin eine zweite JSON-Ausgabedatei mit der Bennenung `<programm-name>_cgi.json`. Diese Datei beschreibt für jeden Prozess, welche Knoten aktiv sind.

2. Die Visualisierungsanwendung wird auf einem [Vite-Entwicklungsserver](https://de.vite.dev/) gestartet, indem im Anwendungsverzeichnis folgender Befehl ausgeführt wird:
```npm run dev```

3. Die Anwendung wird (standardmäßig) unter dem Port 4200 im Browser aufgerufen.

![Screenshot](./cfg-vis_screenshot.png)

1. Das Neuladen der Browserseite startet die Anwendung neu und löscht die temporär gespeicherten Graphdaten.
2. Hinzufügen von Graphdaten. Eine Mehrfachauswahl ist möglich. Zu einer CFG-Datei muss die dazugehörige CGI-Datei geladen werden, um Prozessinformationen anzeigen zu können.
3. Die Daten des aktuell ausgewählten Graphen werden neu geladen (bspw. nachdem der Programmcode verändert und neu kompiliert wurde).
4. Umbennenen des aktuell ausgewählten Graphen. Die Graphnamen in der Auswahlleiste müssen einzigartig sein.
5. Löschen des aktuell ausgewählten Graphen.
6. Aktuell ausgewählter Graph mit seiner ID und seinem (programminternen) Namen.
7. Anpassung der Breite der Seitenleiste.
8. Mini-Map zur Orientierung.
9. Minimierung/Maximierung des Graph-Controls Menüs.
10. Layout-Auswahl. Standardmäßig ist Dagre ausgewählt und das Auto-Layout aktiviert. Dadurch wird beim Wechseln der Graphen, umschalten der Prozessansichten und nach dem Aus- oder Einklappen von Funktionen automatisch ein Layout neu berechnet. Bei Deaktivierung der Auto-Layout Funktion wird lediglich ein Layout neu berechnet, wenn der Nutzer manuell einen der drei Layout-Buttons klickt.
11. Alle Funktionen minimieren (Collapse) oder maximieren (Expand).
12. Nutzerspezifische Beschränkung der Knotendimensionen.
13. Auswahl der Graphansicht. Zur Verfügung steht der Modus "overview", in dem der Kontrollflussgraph angezeigt wird. Im "side-by-side"-Modus werden alle Prozess-Kontrollflussgraphen nebeneinander dargestellt. Zuletzt kann man auch die einzelnen Prozessränge auswählen, wenn ein bestimmter Prozess von Interesse ist.
14. Minimierung (bzw. Maximierung) einer Funktion (im Screenshot-Beispiel die Funktion test() von Prozess 0).

### English

This subproject contains the visualization of the control flow of a C-program as an interactive graph in a web application.

Prerequisites for using the control flow graph visualization are the installation of the Clang compiler including the SPMD-plugin (see ../spmd-plugin) as well as the package manager [npm](https://www.npmjs.com/). Additionally, the source code of the program to be visualized must be available.

When using the visualization application for the first time, the required JavaScript libraries must be installed. To do this, execute the following in the application directory (where the `package.json` file is located):
``` npm install ```

If you use this feature repeatedly, these steps are necessary to display a control chart (and, if applicable, the associated process information):

1. The program to be visualized must be compiled using the Clang compiler including the plugin to generate a JSON output file. In the working directory (where the C-program is located):
```MPICH_CC=clang mpicc -g -lm -fplugin=$SPMD_PLUGIN <program-name>.c```
A JSON file named ```<program-name>_cfg.json``` is generated. This file contains all information regarding the program's control flow. In the case of a parallelized program, the plugin generates a second JSON output file named ```<program-name/>_cgi.json This file describes which nodes are active for each process.
A JSON file named `<program-name>_cfg.json` is generated. This file contains all information regarding the program's control flow. In the case of a parallelized program, the plugin generates a second JSON output file named `<program-name/>_cgi.json`. This file describes which nodes are active for each process.

2. The visualization application is started on a [Vite development server](https://vitejs.dev/) by executing the following command in the application directory:
```npm run dev```

3. The application is started (by default) on port 4200 in your browser.

![Screenshot](./cfg-vis_screenshot.png)

1. Reloading the browser page restarts the application and clears the temporarily stored graph data.
2. Add graph data. Multiple selections are possible. To display process information, the corresponding CGI file must be loaded along with a CFG file.
3. The data for the currently selected graph is reloaded (e.g., after the program code has been modified and recompiled).
4. Rename the currently selected graph. Graph names in the selection bar must be unique.
5. Delete the currently selected graph.
6. Currently selected graph with its ID and its (internal) name.
7. Adjust the width of the sidebar.
8. Mini-map for orientation.
9. Minimize/maximize the Graph Control menu.
10. Layout selection. By default, Dagre is selected and Auto-Layout is enabled. This causes the layout to be automatically recalculated when switching graphs, changing process views, or after expanding or collapsing functions. If the Auto-Layout function is disabled, the layout is only recalculated when the user manually clicks one of the three layout buttons.
11. Minimize (Collapse) or maximize (Expand) all functions.
12. User-specific restrictions on node dimensions.
13. Selection of the graph view. The “overview” mode is available, in which the control flow graph is displayed. In “side-by-side” mode, all process control flow graphs are displayed side by side.
14. Minimizing (or maximizing) a function (in the screenshot example, the test() function of process 0).
