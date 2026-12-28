---
id: intro-datos
title: "Estructura de datos"
sidebar_label: "📄 Presentación"
description: "Estructura de datos en problemas informáticos."
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **Introducción a la estructura de datos**

Las **estructuras de datos** son formas específicas de organizar, almacenar y relacionar conjuntos de datos en la memoria del computador para poder acceder a ellos, modificarlos y procesarlos de manera eficiente. 

En ciencias de la computación también se utiliza el concepto de **Tipo de Dato Abstracto (ADT, *Abstract Data Type*)** para definir un modelo lógico de organización (como una pila, una cola o un mapa) separado de los detalles de su implementación interna. La forma en que se implementa una estructura de datos determina directamente la **complejidad computacional** —es decir, el tiempo de ejecución y la cantidad de memoria RAM que consumen las operaciones de un algoritmo cuando el volumen de datos crece.

:::info
Te recomiendo ver este video.
<YouTubeVideo id="9ifwAPFxpu0" title="Las estructuras de datos" />
:::

### Clasificación Principal

#### **A. Estructuras Lineales y Secuenciales**
Organizan los elementos uno detrás de otro manteniendo una relación de orden posicional:

* **Matrices y Arrays (`ndarray`):** Una matriz bidimensional puede modelarse como una lista de listas, mientras que los arreglos numéricos especializados (como `ndarray` de NumPy) almacenan datos homogéneos en un bloque contiguo de memoria, consumiendo mucha menos RAM y acelerando los cálculos científicos frente a las listas nativas.

* **Listas y Arreglos (`list`):** Son colecciones ordenadas y mutables que permiten almacenar elementos accesibles por su posición o índice (comenzando en `0`, o desde `-1` de atrás hacia adelante). En Python, consultar un índice o añadir un elemento al final (`append`) toma tiempo constante $O(1)$, pero buscar un valor (`in` / `index`) o insertar/eliminar al inicio requiere tiempo lineal $O(n)$ porque obliga a recorrer o desplazar los demás elementos.

* **Tuplas (`tuple`):** Secuencias inmutables y de longitud fija; una vez creadas no pueden modificarse, lo que las hace más ligeras en memoria que las listas y adecuadas para registros cuya estructura no debe cambiar.

* **[Listas Enlazadas (*Linked Lists*)](/docs/estructura-datos/lista):** Están formadas por nodos independientes (`Node`), donde cada nodo guarda un dato y una referencia (`next`) hacia el siguiente nodo de la secuencia.

* **[Pilas (*Stacks*)](/docs/estructura-datos/pila):** Estructuras secuenciales de acceso restringido a un solo extremo bajo la regla **LIFO** (*Last In, First Out*: el último elemento en entrar es el primero en salir). Sus operaciones principales (`push`, `pop`, `top`, `isEmpty`) se ejecutan en tiempo $O(1)$ y son esenciales para la pila de llamadas en ejecución (*run-time stack*), evaluación de expresiones matemáticas y verificación de paréntesis.

* **[Colas (*Queues* y `deque`)](/docs/estructura-datos/cola):** Funcionan bajo el principio **FIFO** (*First In, First Out*: el primero en entrar es el primero en salir), actuando como búferes de espera ordenados. En Python, `collections.deque` es la estructura recomendada cuando se necesita insertar o extraer elementos por el inicio de forma eficiente.



#### **B. Estructuras Asociativas y de Unicidad (Tablas *Hash*)**
En lugar de acceder por posición numérica, utilizan una función *hash* para transformar las claves o elementos en direcciones de búsqueda directa:

* **Conjuntos (`set` y `frozenset`):** Colecciones sin orden posicional que no admiten elementos duplicados y requieren que sus elementos sean inmutables (*hasheables*). Gracias al cálculo del *hash*, comprobar si un dato pertenece al conjunto (`e in s`) tiene complejidad promedio $O(1)$.

* **Diccionarios o Mapas (`dict`):** También conocidos como mapas *hash* o arreglos asociativos, almacenan pares **clave-valor** donde cada clave única apunta a un valor asociado. Al estar implementados internamente sobre tablas *hash*, permiten insertar, modificar y recuperar valores por su clave en tiempo $O(1)$.



#### **C. Estructuras Jerárquicas y No Lineales**
Permiten modelar relaciones ramificadas, jerarquías o redes complejas donde cada elemento puede conectarse con múltiples elementos:

* **Árboles (*Trees*):** A diferencia de una lista enlazada (un enlace por nodo), en un árbol cada nodo puede tener dos o más enlaces hacia nodos hijos, partiendo desde una **raíz** superior hasta las **hojas** inferiores. Destacan:
  * **Árboles Binarios de Búsqueda (BST) y AVL:** Los árboles AVL mantienen su altura balanceada automáticamente, garantizando búsquedas, inserciones y eliminaciones en tiempo $\Theta(\log n)$.

  * **Árboles B (*B-Trees*):** Diseñados para mantenerse balanceados y operar eficientemente en disco (sin cargar todo el índice en RAM), siendo fundamentales en bases de datos relacionales para índices y operaciones *join* en $O(\log n)$.

  * **Tries (Árboles de prefijos):** Especializados en la recuperación rápida de claves formadas por secuencias (como palabras carácter a carácter en correctores ortográficos), aprovechando el solapamiento de prefijos para ahorrar espacio.

  * **Árboles de Sintaxis Abstracta (AST):** Usados por intérpretes y compiladores para representar y evaluar la estructura gramatical del código fuente.

* **Monticulos (*Heaps*):** Son árboles binarios completos que mantienen una propiedad de orden parcial (cada nodo padre es mayor —o menor— que sus descendientes) y suelen almacenarse en un arreglo. Se utilizan para implementar **colas de prioridad**, el algoritmo de ordenamiento *Heapsort* y algoritmos de rutas en grafos.

* **Grafos ($G = (V, E)$):** Son la generalización matemática más amplia (de hecho, todo árbol es un grafo acíclico y conectado). Se componen de un conjunto de vértices ($V$) y aristas ($E$) que representan conexiones o transiciones. Pueden ser dirigidos o no dirigidos, cíclicos o acíclicos, y en código se representan mediante listas de adyacencia, listas de aristas o matrices de adyacencia según las exigencias del algoritmo.



#### **D. Estructuras Probabilísticas**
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

