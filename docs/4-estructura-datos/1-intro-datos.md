---
id: intro-datos
title: "Estructura de datos"
sidebar_label: "📄 Presentación"
description: "Estructura de datos en problemas informáticos."
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **Memoria Ram**

Para entender cómo se conectan la **memoria RAM**, las **direcciones de memoria** y las **estructuras de datos**, imagina que la memoria RAM es una calle gigantesca llena de casilleros numerados (cada casillero guarda un dato).

* **La memoria RAM** es todo el conjunto de casilleros disponibles para tu programa mientras está encendido.

![ram direccion](img/ram_direccion.webp)

* **Las direcciones de memoria** son los números únicos pintados en la puerta de cada casillero. Sirven para que el computador sepa exactamente dónde encontrar o guardar algo sin tener que abrirlos todos uno por uno.

![ram dimension](img/ram_dimension.webp)

* **Las estructuras de datos** son las distintas formas en que decides *organizar* tus cosas en esos casilleros:
* **Arreglo (Array):** Es como alquilar una fila de casilleros *uno al lado del otro*. Si sabes el número del primero y quieres ir al cuarto, solo caminas tres puertas más allá. Es rapidísimo para llegar, pero difícil si después necesitas agregar más casilleros al final y el vecino ya ocupó el espacio.

* **Estructura Enlazada (Lista Enlazada):** Es como una búsqueda del tesoro. Guardas tu primer dato en un casillero cualquiera y, junto con él, dejas una nota que dice *"el siguiente dato está en el casillero #842"*. Puedes usar casilleros libres en cualquier parte de la calle, pero para llegar al cuarto dato, tienes que ir saltando de pista en pista.



A nivel de arquitectura computacional, la memoria **RAM** (*Random Access Memory*) puede abstraerse como un enorme arreglo unidimensional de celdas de memoria. Cada celda posee una **dirección de máquina** única (un número binario) que permite al procesador acceder a su contenido.

Una **estructura de datos** (o tipo de dato concreto) define la representación interna de una colección de datos en la RAM. La forma en que una estructura gestiona las direcciones de memoria determina sus compromisos (*trade-offs*) de rendimiento en tiempo y espacio:

#### A. Memoria Contigua y Acceso Aleatorio (Arreglos)

Los arreglos asignan un bloque de **memoria contigua** (celdas físicamente adyacentes). Gracias a esto, la secuencia lógica de los elementos coincide con su secuencia física en la RAM. Esto permite el **acceso aleatorio** en tiempo constante $O(1)$ mediante una fórmula aritmética simple:

$$
\text{Dirección}(i) = \text{Dirección Base} + (\text{Desplazamiento})
$$

$$
\text{Dirección}(i) = B + (i \times C)
$$

* $\text{Dirección}(i)$: Es la dirección física en RAM del elemento ubicado en el índice $i$.

* $B$ (**Dirección Base**): Es la dirección de memoria de la primera celda del arreglo (índice $0$).

* $i$ (**Índice**): Es la posición lógica del elemento que deseamos consultar (ej. $0, 1, 2, \dots, n-1$).

* $C$: Es una constante que representa el número de celdas de memoria que ocupa cada elemento del arreglo. (En Python, donde el arreglo almacena referencias a objetos, $C$ es siempre $1$ celda lógica por posición).


**Implicación:** Al no tener que recorrer las celdas anteriores para encontrar un elemento, el tiempo de acceso es idéntico sin importar si el arreglo tiene 10 o 10 millones de datos. Su desventaja es que su tamaño físico es rígido; redimensionarlo requiere crear un nuevo bloque contiguo y copiar todos los datos existentes.

#### B. Memoria No Contigua y Punteros/Referencias (Estructuras Enlazadas)

Las estructuras enlazadas (como las listas simplemente enlazadas) desacoplan la secuencia lógica de la posición física en la RAM mediante el uso de **memoria no contigua**. La unidad básica es el **nodo**, que almacena dos componentes:

1. El **dato** o valor.


2. Una **referencia o puntero** (en lenguajes como C++ se llaman *punteros*; en Python son *referencias a objetos*) que guarda la dirección de memoria del siguiente nodo en la secuencia.



* En el entorno de ejecución de Python (**PVM** - *Python Virtual Machine*), todos los objetos (incluidos los nodos) se alojan dinámicamente en una región de memoria no contigua llamada el **heap de objetos** (*object heap*).


* El último nodo apunta a un valor vacío (`None` en Python, `null` en otros lenguajes) para indicar el final.



**Implicación:** No se desperdicia memoria preasignando espacio, y las inserciones o eliminaciones al inicio o una vez encontrada la posición son en tiempo constante $O(1)$ sin desplazar otros datos. Sin embargo, el acceso a una posición arbitraria $i$ requiere recorrer los enlaces desde el inicio, lo que toma tiempo lineal $O(n)$.

#### C. Transformación Clave a Dirección (Tablas Hash)

Una tercera forma de relacionar datos y direcciones son las **tablas hash**, que utilizan una función matemática (*hashing*) para transformar una clave directamente en un índice (una dirección relativa) dentro de un arreglo subyacente. Esto permite inserciones, búsquedas y eliminaciones en tiempo constante $O(1)$ en el caso promedio.



### Comparativa de Rendimiento y Memoria

| Característica | Arreglo (Memoria Contigua) | Lista Enlazada (Memoria No Contigua) |
| --- | --- | --- |
| **Ubicación en RAM** | Celdas físicamente adyacentes

 | Celdas dispersas en el *object heap*

 |
| **Acceso por índice ($i$)** | $O(1)$ (Cálculo aritmético directo)

 | $O(n)$ (Recorrido secuencial de referencias)

 |
| **Inserción / Eliminación al inicio** | $O(n)$ (Requiere desplazar elementos)

 | $O(1)$ (Solo se reasignan referencias)

 |
| **Redimensionamiento** | Costoso en tiempo y memoria ($O(n)$)

 | Constante ($O(1)$) por cada nodo

 |
| **Costo extra de memoria** | Nulo (solo almacena los datos)

 | Alto (requiere memoria adicional para los enlaces/referencias)

 |



### Ejemplo en Python

En Python podemos inspeccionar las direcciones de memoria reales (identificadores únicos en el *heap* de la PVM) usando la función integrada `id()`. El siguiente script compara una lista de Python (que internamente usa un arreglo contiguo de referencias) frente a una lista simplemente enlazada construida con nodos, y genera un gráfico visual utilizando `matplotlib`.

<details>
<summary>🖥️ Direcciones de memoria</summary>

```python showLineNumbers
import matplotlib.pyplot as plt
import matplotlib.patches as patches

# 1. Definición de la estructura de Nodo para la Lista Enlazada
class Nodo:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente

# Creamos los datos
valores = [10, 20, 30, 40]

# --- Estructura A: Lista de Python (Arreglo dinámico de referencias) ---
arreglo = list(valores)
# Obtenemos las direcciones de memoria de los objetos que guarda el arreglo
dir_arreglo = [hex(id(x))[-4:] for x in arreglo] # Últimos 4 dígitos hexadecimales para legibilidad

# --- Estructura B: Lista Enlazada (Nodos no contiguos en el heap) ---
nodo4 = Nodo(40)
nodo3 = Nodo(30, nodo4)
nodo2 = Nodo(20, nodo3)
cabeza = Nodo(10, nodo2)

nodos = []
actual = cabeza
while actual is not None:
    sig_dir = hex(id(actual.siguiente))[-4:] if actual.siguiente else "None"
    nodos.append((actual.dato, hex(id(actual))[-4:], sig_dir))
    actual = actual.siguiente

# 2. Visualización gráfica en fondo blanco
fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(10, 6), facecolor='white')
fig.suptitle('Representación en Memoria RAM: Arreglo vs. Lista Enlazada', fontsize=14, fontweight='bold')

# Gráfico 1: Arreglo (Memoria Contigua)
ax1.set_title('1. Arreglo (Bloque de memoria contigua - Acceso O(1))', fontsize=11, loc='left')
ax1.set_xlim(0, 10)
ax1.set_ylim(0, 2.5)
ax1.axis('off')

x_start = 1.0
box_w, box_h = 1.8, 1.0
for i, val in enumerate(arreglo):
    x = x_start + i * box_w
    # Celdas pegadas una al lado de la otra (contiguas)
    rect = patches.Rectangle((x, 0.7), box_w, box_h, linewidth=2, edgecolor='#2c3e50', facecolor='#d6eaf8')
    ax1.add_patch(rect)
    ax1.text(x + box_w/2, 1.2, f'Valor: {val}', ha='center', va='center', fontsize=10, fontweight='bold')
    ax1.text(x + box_w/2, 1.9, f'Índice [{i}]', ha='center', va='center', fontsize=9, color='#1a5276')
    ax1.text(x + box_w/2, 0.45, f'Dir: ...{dir_arreglo[i]}', ha='center', va='center', fontsize=8, color='#566573')

# Gráfico 2: Lista Enlazada (Memoria No Contigua)
ax2.set_title('2. Lista Enlazada (Nodos dispersos en el Heap - Acceso O(n))', fontsize=11, loc='left')
ax2.set_xlim(0, 10)
ax2.set_ylim(0, 2.5)
ax2.axis('off')

x_positions = [0.5, 3.0, 5.5, 8.0]
node_w = 1.6
for i, (dato, mi_dir, sig_dir) in enumerate(nodos):
    x = x_positions[i]
    # Caja de dato
    rect_data = patches.Rectangle((x, 0.7), node_w*0.55, box_h, linewidth=1.8, edgecolor='#1e8449', facecolor='#d4efdf')
    # Caja de puntero/referencia
    rect_next = patches.Rectangle((x + node_w*0.55, 0.7), node_w*0.45, box_h, linewidth=1.8, edgecolor='#1e8449', facecolor='#a9dfbf')
    ax2.add_patch(rect_data)
    ax2.add_patch(rect_next)
    
    ax2.text(x + node_w*0.275, 1.2, f'{dato}', ha='center', va='center', fontsize=10, fontweight='bold')
    ax2.text(x + node_w*0.775, 1.2, f'{sig_dir}', ha='center', va='center', fontsize=7, color='#145a32')
    ax2.text(x + node_w/2, 0.45, f'Dir Nodo: ...{mi_dir}', ha='center', va='center', fontsize=8, color='#566573')
    
    # Flecha hacia el siguiente nodo (simulando el salto en memoria)
    if i < len(nodos) - 1:
        ax2.annotate('', xy=(x_positions[i+1], 1.2), xytext=(x + node_w, 1.2),
                     arrowprops=dict(arrowstyle='->', lw=1.8, color='#1e8449'))

plt.tight_layout()
plt.show()
```
</details>

![](img/estructura_datos.png)


### ¿Qué demuestra este código?

1. En el primer gráfico (**Arreglo**), los elementos están conceptualmente adyacentes. El índice `[i]` permite calcular la posición al instante.

2. En el segundo gráfico (**Lista Enlazada**), cada `Nodo` es un objeto independiente alojado en una dirección distinta del *heap* (`id(actual)`), pero se mantienen unidos gracias a que cada uno almacena la dirección de memoria del siguiente (`actual.siguiente`).



## **Estructuras de datos**

Las **estructuras de datos** son formas específicas de organizar, almacenar y relacionar conjuntos de datos en la memoria del computador para poder acceder a ellos, modificarlos y procesarlos de manera eficiente. 

Para comprender cómo se organizan los datos en computación, resulta útil partir de una idea sencilla: una **estructura de datos** es una forma lógica de agrupar e interrelacionar variables en la memoria para poder manipularlas eficientemente según el problema y el algoritmo que lo resuelve. Desde una perspectiva técnica, estas estructuras se clasifican tanto por su comportamiento en memoria —**estáticas** (tamaño fijo y contiguo) frente a **dinámicas** (tamaño variable mediante nodos y referencias)— como por la topología o relación que mantienen sus elementos entre sí.

En ciencias de la computación también se utiliza el concepto de **Tipo de Dato Abstracto (ADT, *Abstract Data Type*)** para definir un modelo lógico de organización (como una pila, una cola o un mapa) separado de los detalles de su implementación interna. La forma en que se implementa una estructura de datos determina directamente la **complejidad computacional** —es decir, el tiempo de ejecución y la cantidad de memoria RAM que consumen las operaciones de un algoritmo cuando el volumen de datos crece.

:::info
Te recomiendo ver este video.
<YouTubeVideo id="9ifwAPFxpu0" title="Las estructuras de datos" />
:::

### Por qué importa

En términos sencillos, elegir la **estructura de datos** adecuada al resolver un problema informático es como elegir el contenedor correcto antes de organizar un almacén: si guardas herramientas en cajas apiladas sin etiquetas, encontrar una en particular te tomará mucho tiempo; si las organizas en casilleros numerados o en un índice alfabético, la encuentras de inmediato. En computación, un **algoritmo** es la secuencia de pasos para resolver un problema, mientras que una **estructura de datos** es la forma de organizar la información para que las operaciones que ese algoritmo necesita sean rápidas.

La elección de la estructura de datos es determinante al afrontar cualquier problema por cuatro razones fundamentales:


#### 1. Define la eficiencia temporal y hace viables soluciones a gran escala
No existe una «súper estructura de datos» que haga rápidas todas las operaciones; cada una está diseñada para acelerar un conjunto reducido de operaciones específicas. Mientras algunos algoritmos pueden ser rápidos sin estructuras sofisticadas, en muchos problemas elegir la estructura correcta ofrece una mejora drástica de velocidad y evita que un programa tarde tiempos imprácticos —o incluso miles de años— cuando crece el volumen de datos:

* **Evitar búsquedas lineales costosas:** Las **tablas hash** permiten localizar elementos específicos o verificar pertenencia en tiempo promedio constante $O(1)$. En problemas de comparación masiva (como detectar duplicados entre $100.000$ elementos en el problema *Unique Snowflakes*), reemplazar comparaciones por pares de orden $O(n^2)$ por una tabla hash reduce la ejecución a un tiempo lineal esperado $O(n)$, completándose en unos pocos segundos. Sin embargo, si el problema exige encontrar el elemento mínimo, una tabla hash no aporta ventaja alguna sobre un arreglo común.

* **Acelerar algoritmos existentes:** A menudo se parte de un algoritmo funcional y una estructura especializada lo potencia. Por ejemplo, el algoritmo de **Dijkstra** dedica gran parte de su ejecución a buscar el siguiente nodo con menor distancia; al apoyarse en un **Min-Heap** (que encuentra y extrae el mínimo en $O(\log n)$), su rendimiento mejora notablemente.

* **Superar implementaciones ingenuas en colas de prioridad:** En pruebas empíricas comparando implementaciones de colas de prioridad, un **Heap** mantiene un costo promedio logarítmico $O(\log N)$ (al duplicar $N$, el tiempo solo aumenta cerca de $0,8\text{ ns}$), mientras que usar un arreglo fijo, una lista enlazada o una lista estándar de Python hace que el costo crezca de forma lineal con $N$.

* **Evitar sobrecargas innecesarias:** En problemas de grafos donde solo importa saber si dos elementos pertenecen al mismo grupo o comunidad (operaciones *Union* y *Find*), la estructura **Union-Find** acelera la solución frente a usar listas de adyacencia y búsquedas completas en grafos, que resultarían excesivas y demasiado lentas.



#### 2. Determina el equilibrio entre tiempo y memoria (*Space/Time Trade-off*)
Al diseñar software, casi siempre existe un compromiso entre la velocidad de ejecución y la cantidad de memoria consumida: se puede acelerar un algoritmo utilizando memoria adicional, o ahorrar memoria aceptando ejecuciones más lentas. Aunque la memoria actual es económica en computadoras de escritorio, este equilibrio sigue siendo crítico en dispositivos pequeños o sistemas con recursos limitados.

Un ejemplo clásico de este compromiso se observa al comparar **arreglos** frente a **estructuras simplemente enlazadas**:

| Criterio | Arreglo (Bloque contiguo) | Estructura Simplemente Enlazada |
| :--- | :--- | :--- |
| **Acceso y reemplazo por posición** | $O(1)$ en el mejor y peor caso. | Lineal $O(n)$ (excepto el primer elemento). |
| **Inserción / eliminación en medio** | $O(n)$ promedio (requiere desplazar datos). | Lineal $O(n)$ para ubicar la posición (solo es constante en el primer elemento). |
| **Costo de redimensionar** | $O(n)$ en tiempo y memoria (copiar todo a un bloque nuevo). | Constante $O(1)$ en tiempo y memoria en cada inserción o eliminación. |
| **Uso y desperdicio de memoria** | Puede quedar espacio físico reservado sin usar. | No desperdicia celdas vacías (tamaño físico = lógico), pero consume $n$ celdas extra para punteros (y $2n$ si es doblemente enlazada). |



#### 3. Permite modelar el dominio y controlar la complejidad del problema
Los problemas reales suelen ser demasiado complejos para resolverse cómodamente solo con tipos de datos primitivos del lenguaje. El uso de **estructuras de datos** y **Tipos Abstractos de Datos (ADT)** permite crear abstracciones y modelos fieles del dominio del problema, ayudando al desarrollador a concentrarse en la visión general sin perderse en detalles de bajo nivel:

* Si los datos tienen una relación **secuencial** o de acceso restringido, se modelan con listas, pilas (LIFO) o colas (FIFO).

* Si existe una **jerarquía** de dependencia (relación padre-hijo), se modelan mediante **árboles**.

* Si se requieren **conexiones arbitrarias o redes** (como rutas más cortas o relaciones sociales), los **grafos** generalizan lo que un árbol no puede representar.



#### 4. Condiciona qué algoritmos pueden aplicarse
Muchos algoritmos eficientes exigen que los datos estén organizados de una forma específica para funcionar. Por ejemplo, la **búsqueda binaria** requiere un arreglo o lista ordenada para lograr un rendimiento $O(\log n)$ en el peor caso, y el algoritmo **Heapsort** alcanza una complejidad de $O(n \log n)$ apoyándose en las propiedades de inserción y extracción de un montículo. Incluso en las estructuras integradas de Python, como `list`, los diseñadores analizaron qué operaciones eran más frecuentes para optimizarlas, sacrificando el rendimiento de operaciones menos comunes cuando era necesario. Asimismo, técnicas como el **redimensionamiento geométrico** permiten que estructuras basadas en arreglos y tablas hash mantengan inserciones en tiempo amortizado $O(1)$.



#### Resumen práctico para decidir ante un problema

| Si la operación crítica de tu problema es... | Estructura recomendada | Complejidad clave |
| :--- | :--- | :--- |
| Acceder rápido por posición o índice conocido | **Arreglo / Lista** | $O(1)$ en acceso y reemplazo. |
| Buscar rápidamente por clave o verificar pertenencia | **Tabla Hash / Diccionario** | $O(1)$ promedio en búsqueda e inserción. |
| Obtener o extraer repetidamente el mínimo o máximo | **Montículo (*Heap*)** | $O(\log n)$ en inserción y extracción. |
| Realizar consultas rápidas de rangos sobre datos | **Árbol de Segmentos** | Acelera consultas de rango específicas. |
| Mantener grupos equivalentes y unir conjuntos en grafos | **Union-Find** | Optimiza operaciones *Union* y *Find*. |
| Insertar y retirar elementos solo por el inicio sin desplazar | **Lista Enlazada** | $O(1)$ al inicio y sin desperdicio de capacidad. |




### 🖥️ Comparativa de ejecución

Se compara en Python un mismo problema (como detectar duplicados o gestionar una cola de prioridad) resuelto con una lista simple frente a una tabla hash o un heap, midiendo y graficando la diferencia real de tiempos.

<center>
<figure>
![](img/comparacion_tiempos.png)
<figcaption>Muestra cómo divergen estas curvas de tiempo real al aumentar $N$.</figcaption>
</figure>
</center>

Al escalar el tamaño de entrada de $500$ a $8.000$ elementos en Python, **la tabla hash (`set`) fue $1.456\times$ más rápida que una lista simple en la detección de duplicados** ($0,99\text{ ms}$ frente a $1.436,5\text{ ms}$), y **el montículo binario (`heapq`) fue $214\times$ más rápido que una lista en la gestión de una cola de prioridad** ($3,11\text{ ms}$ frente a $665,6\text{ ms}$).


#### Caso 1: Detección de duplicados — Lista $O(n^2)$ vs. Tabla Hash (`set`) $O(n)$

En términos sencillos, buscar duplicados comparando cada elemento con todos los demás es como pedirle a cada persona en una sala que salude y compare su nombre con el de todas las demás personas; en cambio, usar una tabla hash es como tener un registro alfabético en la entrada donde verificas en un instante si el nombre ya fue anotado.

Técnicamente, en el peor caso (cuando no hay duplicados), la comparación por pares realiza exactamente $\frac{n(n-1)}{2}$ comparaciones, lo que corresponde a una complejidad cuadrática $O(n^2)$:

$$
T_{\text{pares}}(n) = \frac{n(n-1)}{2} = \frac{n^2 - n}{2} \in O(n^2)
$$

* **$n$**: Cantidad total de elementos en la colección.
* **$n - 1$**: Número de elementos restantes contra los que se compara cada elemento (dividido entre $2$ para no contar dos veces el mismo par).

En contraste, una **tabla hash** utiliza una función hash para mapear cada elemento a una cubeta (*bucket*) dentro de un arreglo, logrando búsquedas e inserciones en tiempo esperado constante y reduciendo el problema completo a tiempo lineal $O(n)$.

```python
import time
import random

def tiene_duplicados_lista(datos):
    """Comparación por pares sobre lista simple: O(n^2)."""
    n = len(datos)
    for i in range(n):
        for j in range(i + 1, n):
            if datos[i] == datos[j]:
                return True
    return False

def tiene_duplicados_hash(datos):
    """Búsqueda por pertenencia mediante tabla hash (set): O(n) esperado."""
    vistos = set()
    for x in datos:
        if x in vistos:
            return True
        vistos.add(x)
    return False

# Prueba con N = 8.000 elementos únicos (peor caso)
datos = list(range(8000))
random.shuffle(datos)

t0 = time.perf_counter()
tiene_duplicados_lista(datos)
print(f"Lista O(n^2): {(time.perf_counter() - t0) * 1000:.2f} ms")

t0 = time.perf_counter()
tiene_duplicados_hash(datos)
print(f"Hash  O(n):   {(time.perf_counter() - t0) * 1000:.2f} ms")
```



#### Caso 2: Cola de prioridad — Lista $O(n)$ vs. Min-Heap $O(\log n)$

Si administras una sala de urgencias con una lista desordenada, anotar a un paciente nuevo es inmediato ($O(1)$), pero cada vez que llamas al caso más urgente tienes que recorrer toda la lista para encontrarlo ($O(n)$). Con un **Min-Heap**, los pacientes se mantienen parcialmente ordenados en forma de árbol dentro de un arreglo, de modo que el más prioritario siempre está en la raíz y reordenar tras extraerlo toma pocos pasos.

Desde el punto de vista algorítmico, las implementaciones basadas en listas simples escalan de forma lineal $O(N)$ por operación en promedio. Por el contrario, un **montículo binario (*Binary Heap*)** —implementado en Python con `heapq` sobre una lista interna— garantiza que tanto insertar (`enqueue`) como extraer el mínimo (`dequeue`) se ejecuten en $O(\log n)$. Para $N$ inserciones seguidas de $N$ extracciones, el costo total pasa de $O(n^2)$ a $O(n \log n)$.

```python
import heapq
import random
import time

def cola_prioridad_lista(elementos):
    """Inserción O(1) y extracción del mínimo O(n) -> O(n^2) total."""
    cola = []
    for x in elementos:
        cola.append(x)
    extraidos = []
    while cola:
        minimo = min(cola)      # Recorre toda la lista: O(n)
        cola.remove(minimo)     # Desplaza elementos: O(n)
        extraidos.append(minimo)
    return extraidos

def cola_prioridad_heap(elementos):
    """Min-Heap mediante heapq: O(log n) por operación -> O(n log n) total."""
    heap = []
    for x in elementos:
        heapq.heappush(heap, x) # Flota hacia arriba: O(log n)
    extraidos = []
    while heap:
        extraidos.append(heapq.heappop(heap)) # Hunde la raíz: O(log n)
    return extraidos

datos_pq = [random.randint(1, 100000) for _ in range(8000)]

t0 = time.perf_counter()
cola_prioridad_lista(datos_pq)
print(f"Lista (O(n)/op.):   {(time.perf_counter() - t0) * 1000:.2f} ms")

t0 = time.perf_counter()
cola_prioridad_heap(datos_pq)
print(f"Min-Heap (O(log n)): {(time.perf_counter() - t0) * 1000:.2f} ms")
```



#### Resultados empíricos medidos en Python

La siguiente tabla resume los tiempos reales obtenidos en la ejecución de ambos experimentos (en milisegundos):

| Tamaño ($N$) | Duplicados: Lista $O(n^2)$ | Duplicados: Tabla Hash $O(n)$ | Cola Prioridad: Lista $O(n)/\text{op.}$ | Cola Prioridad: Min-Heap $O(\log n)/\text{op.}$ |
| :---: | :---: | :---: | :---: | :---: |
| **500** | $6,21\text{ ms}$ | $0,07\text{ ms}$ | $3,01\text{ ms}$ | $0,21\text{ ms}$ |
| **1.000** | $26,04\text{ ms}$ | $0,08\text{ ms}$ | $11,48\text{ ms}$ | $0,34\text{ ms}$ |
| **2.000** | $101,29\text{ ms}$ | $0,38\text{ ms}$ | $44,10\text{ ms}$ | $0,69\text{ ms}$ |
| **4.000** | $352,45\text{ ms}$ | $0,42\text{ ms}$ | $170,99\text{ ms}$ | $1,46\text{ ms}$ |
| **8.000** | **$1.436,47\text{ ms}$** | **$0,99\text{ ms}$** | **$665,59\text{ ms}$** | **$3,11\text{ ms}$** |

Al duplicar $N$ de $4.000$ a $8.000$, el tiempo de la lista en ambos problemas se cuadruplica ($\approx 4\times$), reflejando el comportamiento cuadrático, mientras que la tabla hash y el Min-Heap permanecen prácticamente planos en la escala de milisegundos.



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


El siguiente diagrama sintetiza la taxonomía completa de las estructuras de datos:


```mermaid
flowchart LR
    Root["<b>Estructuras <br/>de Datos</b>"]

    Root --> Linear["<b>1.Lineales y Secuenciales</b>"]
    Root --> Assoc["<b>2. Asociativas y de Unicidad</b>"]
    Root --> Hier["<b>3. Jerárquicas</b>"]
    Root --> NonLin["<b>4. No Lineales</b>"]

    Linear --> static["Estáticas"]
    Linear --> dinam["Dinámicas"]
    Linear --> acceso["Acceso"]

    static --> arreglos["Arreglos y Vectores"]

    dinam --> listas["<b>Listas*</b>"]

    listas --> listen["Enlazadas simple"]
    listas --> listdob["Doblemente enlazada"]
    listas --> listcir["Circulares "]

    acceso --> pilas["<b>Pilas (Stacks)*</b>"]
    acceso --> colas["<b>Colas*</b>"]

    Assoc --> hash["Tablas Hash"]
    Assoc --> dicc["Diccionarios"]
    Assoc --> sets["Conjuntos (sets)"]
    Assoc --> union["Union-Find"]

    
    Hier --> heapd["Montículos (Heaps)"]
    Hier --> trees["<b>Árboles*</b>"]

    trees --> bin["Binarios"]
    trees --> bst["Búsqueda Binaria"]
    trees --> avl["Balanceados (AVL)"]
    trees --> seg["Segmentos"]

    NonLin --> grafos["<b>Grafos*</b>"]


    grafos --> gpond["Ponderados"]
    grafos --> gdir["Dirigidos"]
    grafos --> gnodir["No Dirigidos"]

    classDef rootStyle fill:#eef2ff,stroke:#4f46e5,stroke-width:2px,color:#1e1b4b
    classDef catStyle fill:#f8fafc,stroke:#64748b,stroke-width:1.5px,color:#0f172a


    class Root rootStyle
    class Linear,Assoc,Hier,NonLin catStyle

```


## **Ejemplos**


Veamos cómo la elección entre **`list`**, **`dict`** y **`heapq`** transforma la complejidad temporal de dos problemas clásicos en Python:



### Caso A: Conteo de frecuencias 
**y búsqueda (`list` vs. `dict`)**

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

### Caso B: Cola de prioridad
**Obtener el menor elemento repetidamente (`list` vs. `heapq`)**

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



### Resumen Comparativo

| Operación / Problema | Con `list` | Con `dict` / `set` | Con `heapq` |
| :--- | :---: | :---: | :---: |
| **Buscar un valor (`in`)** | $O(n)$ | **$O(1)$ promedio** | $O(n)$ |
| **Insertar y extraer el mínimo** | $O(n)$ (o $O(n \log n)$ ordenando) | No aplica (sin orden de prioridad) | **$O(\log n)$** |
| **Eliminar duplicados de $n$ datos** | $O(n^2)$ | **$O(n)$** | No aplica |




