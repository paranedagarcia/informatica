---
id: intro-datos
title: "Estructura de datos"
sidebar_label: "📄 Presentación"
description: "Estructura de datos en problemas informáticos."
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **Introducción a la estructura de datos**

Las **estructuras de datos** son formas específicas de organizar, almacenar y relacionar conjuntos de datos en la memoria del computador para poder acceder a ellos, modificarlos y procesarlos de manera eficiente. 

Para comprender cómo se organizan los datos en computación, resulta útil partir de una idea sencilla: una **estructura de datos** es una forma lógica de agrupar e interrelacionar variables en la memoria para poder manipularlas eficientemente según el problema y el algoritmo que lo resuelve. Desde una perspectiva técnica, estas estructuras se clasifican tanto por su comportamiento en memoria —**estáticas** (tamaño fijo y contiguo) frente a **dinámicas** (tamaño variable mediante nodos y referencias)— como por la topología o relación que mantienen sus elementos entre sí.

En ciencias de la computación también se utiliza el concepto de **Tipo de Dato Abstracto (ADT, *Abstract Data Type*)** para definir un modelo lógico de organización (como una pila, una cola o un mapa) separado de los detalles de su implementación interna. La forma en que se implementa una estructura de datos determina directamente la **complejidad computacional** —es decir, el tiempo de ejecución y la cantidad de memoria RAM que consumen las operaciones de un algoritmo cuando el volumen de datos crece.

:::info
Te recomiendo ver este video.
<YouTubeVideo id="9ifwAPFxpu0" title="Las estructuras de datos" />
:::

### Clasificación Principal

#### **A. Estructuras Lineales y Secuenciales**

En términos simples, funcionan como una fila de personas: cada elemento ocupa una posición definida uno detrás de otro. Técnicamente, cada elemento (excepto el primero) tiene un **único predecesor**, y cada elemento (excepto el último) tiene un **único sucesor**. Organizan los elementos uno detrás de otro manteniendo una relación de orden posicional:

**Estáticas y contiguas:** 

Los **arreglos unidimensionales (vectores)** almacenan datos de tamaño fijo en posiciones consecutivas de memoria, permitiendo acceso directo mediante un índice. En Python, estructuras como las **cadenas (*strings*)** y las **tuplas (*tuples*)** representan colecciones secuenciales inmutables.


* **[Matrices y Arrays (`ndarray`)](/docs/estructura-datos/array):** Una matriz bidimensional puede modelarse como una lista de listas, mientras que los arreglos numéricos especializados (como `ndarray` de NumPy) almacenan datos homogéneos en un bloque contiguo de memoria, consumiendo mucha menos RAM y acelerando los cálculos científicos frente a las listas nativas.

* **Listas y Arreglos (`list`):** Son colecciones ordenadas y mutables que permiten almacenar elementos accesibles por su posición o índice (comenzando en `0`, o desde `-1` de atrás hacia adelante). En Python, consultar un índice o añadir un elemento al final (`append`) toma tiempo constante $O(1)$, pero buscar un valor (`in` / `index`) o insertar/eliminar al inicio requiere tiempo lineal $O(n)$ porque obliga a recorrer o desplazar los demás elementos.

* **Tuplas (`tuple`):** Secuencias inmutables y de longitud fija; una vez creadas no pueden modificarse, lo que las hace más ligeras en memoria que las listas y adecuadas para registros cuya estructura no debe cambiar.

**Dinámicas (enlazadas)** 

Están formadas por **nodos** que contienen el dato y una o más referencias, permitiendo crecer o decrecer durante la ejecución.

* **[Listas Enlazadas (*Linked Lists*)](/docs/estructura-datos/lista):** Están formadas por nodos independientes (`Node`), donde cada nodo guarda un dato y una referencia (`next`) hacia el siguiente nodo de la secuencia. 

    Se dividen en **listas con enlace sencillo**, **listas doblemente enlazadas** (con referencia al nodo anterior y al siguiente para recorridos bidireccionales) y **listas circulares** (donde el último nodo apunta al primero, formando un anillo sin referencias nulas).

**Listas de acceso restringido:** 

Se distinguen por los extremos donde permiten insertar o extraer elementos:

* **[Pilas (*Stacks*)](/docs/estructura-datos/pila):** Estructuras secuenciales de acceso restringido a un solo extremo bajo la regla **LIFO** (*Last In, First Out*: el último elemento en entrar es el primero en salir). Sus operaciones principales (`push`, `pop`, `top`, `isEmpty`) se ejecutan en tiempo $O(1)$ y son esenciales para la pila de llamadas en ejecución (*run-time stack*), evaluación de expresiones matemáticas y verificación de paréntesis.

* **[Colas (*Queues* y `deque`)](/docs/estructura-datos/cola):** Funcionan bajo el principio **FIFO** (*First In, First Out*: el primero en entrar es el primero en salir), actuando como búferes de espera ordenados. En Python, `collections.deque` es la estructura recomendada cuando se necesita insertar o extraer elementos por el inicio de forma eficiente.



#### **B. Estructuras Asociativas y de Unicidad (Tablas *Hash*)**

A diferencia de las estructuras lineales, aquí los elementos no se organizan ni se consultan por su posición relativa o numérica, sino por su valor o mediante una clave asociada. Utilizan una función *hash* para transformar las claves o elementos en direcciones de búsqueda directa


* **Conjuntos (`set` y `frozenset`):** Colecciones sin orden posicional que no admiten elementos duplicados y requieren que sus elementos sean inmutables (*hasheables*). Gracias al cálculo del *hash*, comprobar si un dato pertenece al conjunto (`e in s`) tiene complejidad promedio $O(1)$. . Su variante **ordenada (*Sorted Set*)** mantiene los elementos bajo un criterio de ordenamiento para recorrerlos secuencialmente. Además, la estructura **Union-Find** gestiona conjuntos disjuntos mediante un nodo representante, optimizando la unión y búsqueda de pertenencia.

* **[Diccionarios o Mapas (`dict`)](/docs/estructura-datos/hash):** También conocidos como mapas *hash* o arreglos asociativos, almacenan pares **clave-valor** donde cada clave única (evitando solapamientos) apunta a un valor asociado, aunque los valores sí pueden duplicarse. Las variantes ordenadas (*Sorted Dictionaries* o *TreeMap*) imponen un orden por comparación sobre sus claves. Al estar implementados internamente sobre tablas *hash*, permiten insertar, modificar y recuperar valores por su clave en tiempo $O(1)$.

**Implementación mediante Tablas Hash:** Tanto los conjuntos como los diccionarios no ordenados suelen implementarse con **tablas hash**, que usan una función hash para calcular el índice en un arreglo y lograr búsquedas, inserciones y eliminaciones en tiempo promedio constante $O(1)$. Cuando dos claves generan el mismo índice, se producen colisiones que se resuelven mediante **encadenamiento (*chaining*)** o **direccionamiento abierto (*open addressing*)** (como sondeo lineal o cuadrático).

#### **C. Estructuras Jerárquicas y No Lineales**

Intuitivamente, representan relaciones de dependencia similares a un árbol genealógico o un sistema de directorios de archivos. Técnicamente, se organizan como un árbol invertido donde cada nodo (excepto la **raíz**) tiene exactamente **un único padre** (predecesor), pero puede tener **múltiples hijos** (sucesores).

Permiten modelar relaciones ramificadas, jerarquías o redes complejas donde cada elemento puede conectarse con múltiples elementos:

* **[Árboles (*Trees*)](/docs/estructura-datos/arboles):** A diferencia de una lista enlazada (un enlace por nodo), en un árbol cada nodo puede tener dos o más enlaces hacia nodos hijos, partiendo desde una **raíz** superior hasta las **hojas** inferiores. Destacan:
  * **Árboles Binarios de Búsqueda (BST) y AVL:** Los árboles AVL mantienen su altura balanceada automáticamente, garantizando búsquedas, inserciones y eliminaciones en tiempo $\Theta(\log n)$.

    En un BST, todos los valores del subárbol izquierdo de un nodo son menores o iguales a su valor, y los del subárbol derecho son mayores o iguales. Para evitar que el árbol se desequilibre y degrade su rendimiento a tiempo lineal, existen variantes autobalanceadas como los **árboles AVL** y los **árboles Rojo-Negro**.

  * **Árboles B (*B-Trees*):** Diseñados para mantenerse balanceados y operar eficientemente en disco (sin cargar todo el índice en RAM), siendo fundamentales en bases de datos relacionales para índices y operaciones *join* en $O(\log n)$.

  * **Tries (Árboles de prefijos):** Especializados en la recuperación rápida de claves formadas por secuencias (como palabras carácter a carácter en correctores ortográficos), aprovechando el solapamiento de prefijos para ahorrar espacio.

  * **Árboles de Sintaxis Abstracta (AST):** Usados por intérpretes y compiladores para representar y evaluar la estructura gramatical del código fuente.

* **[Montículos (*Heaps*)](/docs/estructura-datos/heap):** Son árboles binarios completos que mantienen una propiedad de orden parcial (cada nodo padre es mayor —o menor— que sus descendientes) y suelen almacenarse en un arreglo. Diseñados para extraer rápidamente el elemento extremo: en un **Max-Heap** cada padre tiene mayor o igual prioridad que sus hijos, mientras que en un **Min-Heap** ocurre lo inverso. Se utilizan para implementar **colas de prioridad**, el algoritmo de ordenamiento *Heapsort* y algoritmos de rutas en grafos.

* **Árboles especializados:** Incluyen los **árboles de segmentos (*Segment Trees*)**, que dividen un arreglo en intervalos para responder consultas de rango y actualizaciones en tiempo logarítmico $O(\log n)$, y los **árboles de expresión**.



#### **D. Estructuras No Lineales**

En estas estructuras desaparece la restricción jerárquica o secuencial: un elemento puede estar conectado con **múltiples predecesores y múltiples sucesores** simultáneamente.
* **[Grafos (*Graphs*)](/docs/estructura-datos/grafo):** Son colecciones de nodos (vértices) conectados por aristas donde los nodos enlazados actúan como vecinos. Permiten modelar redes complejas (como rutas de vuelos entre ciudades) y pueden ser **dirigidos**, **no dirigidos** o **ponderados** (con pesos en las aristas). Se representan principalmente mediante **matrices de adyacencia** o **listas de adyacencia** y sirven de base para algoritmos de recorrido (BFS y DFS), detección de ciclos, ordenamiento topológico y cálculo de caminos mínimos (Dijkstra, Floyd).

* **Arreglos bidimensionales y multidimensionales:** Las **matrices** y arreglos de $n$ dimensiones también se clasifican como **estructuras de datos estáticas no lineales**, ya que requieren $n$ índices (uno por cada dimensión) para referenciar y acceder a cada componente.

#### **E. Estructuras Probabilísticas**
Están diseñadas para procesar volúmenes masivos de datos bajo restricciones estrictas de memoria o tiempo, entregando respuestas aproximadas con una probabilidad de acierto conocida y controlable. Entre las más usadas se encuentran los **Filtros de Bloom** (*Bloom filters*) para pruebas rápidas de membresía con mínimo uso de espacio y **HyperLogLog (HLL)** para estimar conteos únicos a gran escala.



### Diseño y Análisis de Algoritmos?

1. **Impacto directo en el rendimiento:** Elegir la estructura incorrecta puede volver inviable un algoritmo a gran escala. Por ejemplo, buscar un número al final de una estructura de 1.000.000 de elementos toma cerca de **4.8 ms** en una `list` (búsqueda lineal $O(n)$), frente a apenas **31.4 ns** en un `set` (búsqueda por *hash* $O(1)$).

2. **Acoplamiento con el algoritmo:** Muchos algoritmos clásicos dependen de una representación específica para alcanzar su eficiencia óptima: **Kruskal** puede operar sobre una lista de aristas, **Dijkstra** requiere información de vértices y aristas (y mejora de $O(|V|^2)$ a $O(|V| \log |V|)$ con una cola de prioridad/*heap*), y los recorridos **DFS** y **BFS** se apoyan respectivamente en pilas y colas.

3. **Compromiso Espacio-Tiempo (*Space/Time Tradeoff*):** Las estructuras de datos permiten intercambiar memoria RAM por velocidad de ejecución. Un ejemplo clásico es la técnica de ***memoization***, donde se usa un diccionario para almacenar resultados de subproblemas ya resueltos y evitar recalcularlos en algoritmos recursivos.


## **Ejemplos**


Veamos cómo la elección entre **`list`**, **`dict`** y **`heapq`** transforma la complejidad temporal de dos problemas clásicos en Python:



### Caso A: Conteo de frecuencias y búsqueda (`list` vs. `dict`)

Imagina que debes **contar cuántas veces aparece cada palabra** en un texto largo (como *El Quijote*).

#### **Enfoque 1: Usando dos `list` paralelas — $O(n^2)$**
Cada vez que llega una palabra, debemos buscar si ya existe con `index()` o `in`, operaciones que recorren la lista secuencialmente en tiempo **$O(n)$**:

```python
def contar_con_listas(palabras):
    vistas = []
    conteos = []
    for palabra in palabras:                  # O(n) iteraciones
        if palabra in vistas:                 # O(n) búsqueda lineal
            pos = vistas.index(palabra)       # O(n) búsqueda lineal
            conteos[pos] += 1
        else:
            vistas.append(palabra)            # O(1) amortizado
            conteos.append(1)
    return vistas, conteos
```
* **Costo total:** Ejecutar una búsqueda $O(n)$ dentro de un bucle $O(n)$ produce una complejidad cuadrática **$O(n^2)$**. En el análisis de *El Quijote* con `cProfile`, `list.index()` acumuló 381.217 llamadas y consumió el **96% del tiempo total** (5,641 segundos en total).

#### **Enfoque 2: Usando un `dict` — $O(n)$**
Al usar un diccionario, Python calcula el *hash* de la palabra para ubicarla directamente en la tabla *hash* en tiempo promedio **$O(1)$**, independientemente de cuántas palabras haya almacenadas:

```python
def contar_con_diccionario(palabras):
    conteos = {}
    for palabra in palabras:                  # O(n) iteraciones
        conteos[palabra] = conteos.get(palabra, 0) + 1  # O(1) promedio
    return conteos
```
* **Costo total:** Al bajar la búsqueda interna de $O(n)$ a $O(1)$, el algoritmo completo pasa a complejidad lineal **$O(n)$**. En el mismo problema de *El Quijote*, cambiar de listas a un diccionario redujo el tiempo de ejecución de **5,641 segundos a 0,124 segundos**.
* **Referencia directa de búsqueda:** En una colección de **1.000.000 de elementos**, verificar si el último elemento existe con `999999 in lista` toma **4,8 ms**, mientras que en una tabla *hash* (`set` o `dict`) toma **31,4 ns** (una mejora de **152.841 veces**). *(Nota: nunca conviertas una lista a `set` solo para una única búsqueda, ya que construir el `set` recorre toda la lista en $O(n)$ y resulta más lento: 25,6 ms).*

---

### Caso B: Cola de prioridad / Obtener el menor elemento repetidamente (`list` vs. `heapq`)

Ahora imagina que administras **tareas con prioridad** (donde el número menor significa mayor urgencia) o buscas los **$k$ elementos menores**, y constantemente insertas tareas nuevas y extraes la más urgente.

#### **Enfoque 1: Usando `list` — $O(n)$ por extracción o $O(n \log n)$ por reordenamiento**
* Si mantienes la lista desordenada, insertar con `append()` es **$O(1)$** amortizado, pero encontrar y extraer el mínimo exige recorrer toda la lista en **$O(n)$**.
* Si reordenas la lista con `sort()` tras cada inserción, cada paso cuesta **$O(n \log n)$**.

#### **Enfoque 2: Usando `heapq` (Montículo binario) — $O(\log n)$**
El módulo `heapq` organiza una lista interna como un **montículo mínimo**, garantizando que el elemento más pequeño esté siempre en la raíz (índice `0`) sin tener que ordenar toda la lista:

```python
import heapq

tareas = []
# Insertar elementos manteniendo la propiedad de heap: O(log n)
heapq.heappush(tareas, (3, "Revisar correo"))
heapq.heappush(tareas, (1, "Atender caída de servidor"))
heapq.heappush(tareas, (2, "Compilar reporte"))

# Extraer siempre la tarea de mayor prioridad (menor número): O(log n)
while tareas:
    prioridad, descripcion = heapq.heappop(tareas)
    print(prioridad, descripcion)
```
* **Costo total:** Tanto insertar (`heappush`) como extraer el mínimo (`heappop`) tienen complejidad **$O(\log n)$**.
* **Impacto en algoritmos reales:** En el algoritmo de **Dijkstra** para caminos mínimos en grafos, reemplazar la búsqueda lineal del siguiente vértice por una cola de prioridad (`heapq`) reduce la complejidad total de **$O(|V|^2)$** a **$O(|V| \log |V|)$**. Si además solo necesitas los $k$ menores elementos de un flujo de datos, `heapq.nsmallest(k, iterable)` evita ordenar la colección completa.

---

### **Resumen Comparativo**

| Operación / Problema | Con `list` | Con `dict` / `set` | Con `heapq` |
| :--- | :---: | :---: | :---: |
| **Buscar un valor (`in`)** | $O(n)$ | **$O(1)$ promedio** | $O(n)$ |
| **Insertar y extraer el mínimo** | $O(n)$ (o $O(n \log n)$ ordenando) | No aplica (sin orden de prioridad) | **$O(\log n)$** |
| **Eliminar duplicados de $n$ datos** | $O(n^2)$ | **$O(n)$** | No aplica |





El siguiente diagrama **Mermaid** sintetiza la taxonomía completa de las estructuras de datos solicitadas:

```mermaid
flowchart LR
    Root["<b>Estructuras de Datos</b><br/>(Estáticas y Dinámicas)"]

    Root --> Linear["<b>1. Lineales y Secuenciales</b>"]
    Root --> Assoc["<b>2. Asociativas y de Unicidad</b>"]
    Root --> Hier["<b>3. Jerárquicas</b>"]
    Root --> NonLin["<b>4. No Lineales</b>"]

    subgraph SG1["Lineales y Secuenciales"]
        direction TB
        L_Est["<b>Estáticas / Contiguas</b><br/>• Arreglos / Vectores (1D)<br/>• Tuplas y Cadenas (Inmutables)"]
        L_Din["<b>Dinámicas (Nodos y Enlaces)</b><br/>• Listas Enlazadas Simples<br/>• Listas Doblemente Enlazadas<br/>• Listas Circulares"]
        L_Rest["<b>De Acceso Restringido</b><br/>• Pilas / Stacks (LIFO)<br/>• Colas / Queues (FIFO)<br/>• Colas Dobles / Deques<br/>• Colas de Prioridad"]
    end

    subgraph SG2["Asociativas y de Unicidad"]
        direction TB
        A_Set["<b>De Unicidad (Sin duplicados)</b><br/>• Conjuntos / Sets<br/>• Conjuntos Ordenados (Sorted Sets)<br/>• Conjuntos Disjuntos (Union-Find)"]
        A_Map["<b>Asociativas (Clave - Valor)</b><br/>• Diccionarios / Mapas / Tablas de Símbolos<br/>• Diccionarios Ordenados (TreeMap)"]
        A_Hash["<b>Implementación Base</b><br/>• Tablas Hash<br/>(Encadenamiento y Direccionamiento Abierto)"]
    end

    subgraph SG3["Jerárquicas"]
        direction LR
        H_Gen["<b>Árboles Generales</b><br/>• Árboles N-arios"]
        H_Bin["<b>Árboles Binarios</b>"]
        H_Heap["<b>Montículos (Heaps)</b><br/>• Max-Heap y Min-Heap"]

        H_bst["Búsqueda (BST)"]
        H_avl["Balanceados (AVL)"]
        H_exp["Expresión"]
        H_seg["Segmentos"]

        H_Bin --> H_bst
        H_Bin --> H_avl
        H_Bin --> H_exp
        H_Bin --> H_seg
    end

    subgraph SG4["No Lineales"]
        direction LR
        NL_Graph["<b>Grafos (Relaciones N:M)</b>"]
        NL_Est["<b>Estáticas</b><br/>"]

        NL_mat["Matrices (2D)"]
        NL_mul["Arreglos multidimesionales"]

        NL_Est --> NL_mat
        NL_Est --> NL_mul

        nl_dir["Dirigidos"]
        nl_nodir["No Dirigidos"]
        nl_pon["Ponderados"]

        NL_Graph --> nl_dir
        NL_Graph --> nl_nodir
        NL_Graph --> nl_pon
    end

    Linear --- SG1
    Assoc --- SG2
    Hier --- SG3
    NonLin --- SG4

    classDef rootStyle fill:#eef2ff,stroke:#4f46e5,stroke-width:2px,color:#1e1b4b
    classDef catStyle fill:#f8fafc,stroke:#64748b,stroke-width:1.5px,color:#0f172a
    classDef boxStyle fill:#ffffff,stroke:#cbd5e1,stroke-width:1px,color:#1e293b

    class Root rootStyle
    class Linear,Assoc,Hier,NonLin catStyle
    class L_Est,L_Din,L_Rest,A_Set,A_Map,A_Hash,H_Gen,H_Bin,H_Heap,NL_Graph,NL_Mat boxStyle
```



---

🐍 ¿Te gustaría que desarrollemos ejemplos prácticos en Python (con visualización gráfica de su estructura y complejidad algorítmica) para alguna de estas ramas en particular?

