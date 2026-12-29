---
id: practico1
title: "Práctico 1"
sidebar_label: "📄 Guía practica"
description: "Estructura de datos en problemas informáticos."
---

## **Guía Práctica** 
**Selección de Estructuras de Datos en Escenarios Algorítmicos**


Elegir la estructura de datos adecuada antes de escribir un algoritmo suele marcar la diferencia entre una solución que responde en milisegundos y otra que se vuelve inviable cuando crece el volumen de entrada. En computación, un algoritmo define la secuencia lógica de pasos para resolver un problema, mientras que la estructura de datos organiza la información en memoria para que las operaciones que ese algoritmo repite con mayor frecuencia resulten rápidas. Esta guía práctica ofrece un marco de decisión basado en las operaciones críticas de cada problema, desarrolla seis escenarios algorítmicos resueltos con implementaciones en Python y concluye con un cuestionario de autoevaluación y su clave comentada para consolidar el criterio de selección.



### 1. Criterios de Selección: 
**Operaciones Críticas y Compromiso Tiempo-Memoria**

No existe una estructura de datos universal que optimice todas las operaciones al mismo tiempo; cada una está diseñada para acelerar un subconjunto específico de tareas a cambio de sacrificar otras o de consumir memoria adicional. Como se destaca en *Estructuras de datos*, la dificultad para resolver un problema radica muchas veces en escoger la estructura adecuada, ya que la elección del algoritmo y la organización de los datos que manipulará están estrechamente ligadas.

Antes de seleccionar una estructura, conviene responder tres preguntas sobre el problema: cuál es la operación dominante (buscar por clave, extraer el extremo, consultar rangos o insertar en posiciones intermedias), si el tamaño de los datos es fijo o dinámico, y qué margen existe en el compromiso entre tiempo y memoria (*space-time trade-off*). La siguiente tabla resume los criterios de selección inmediata según la operación crítica identificada en el enunciado del problema.

| Operación crítica dominante | Estructura recomendada | Complejidad temporal clave | Compromiso principal |
| ----- | ----- | ----- | ----- |
| Acceso y reemplazo por índice conocido | Arreglo estático o dinámico (`list`) | $O(1)$ en lectura y escritura | Inserciones intermedias en $O(n)$ por desplazamiento |
| Búsqueda repetida por clave o pertenencia | Tabla Hash (`set` o `dict`) | $O(1)$ promedio esperado | No mantiene orden ni acelera búsquedas de mínimo/máximo |
| Extracción repetida del mínimo o máximo | Montículo Binario (`heapq` / Heap) | $O(\log n)$ en inserción y extracción | No permite búsquedas arbitrarias rápidas por valor |
| Consultas frecuentes sobre rangos de un arreglo | Árbol de Segmentos (*Segment Tree*) | $O(\log n)$ por consulta y actualización | Requiere asignar un arreglo auxiliar de tamaño $4n$ |
| Agrupación dinámica y equivalencia en grafos | *Union-Find* (con unión por tamaño) | Casi constante en *Union* y *Find* | No calcula distancias ni caminos más cortos |
| Inserción y borrado frecuente en el frente | Lista enlazada (simple o doble) | $O(1)$ al inicio (y al final con cola) | Pierde acceso aleatorio ($O(n)$) y usa memoria en punteros |

A partir de este mapa inicial, la práctica profesional y académica exige reconocer cómo se traduce cada patrón en código concreto y cómo cambia la complejidad asintótica al sustituir una estructura ingenua por la estructura especializada.



### 2. Escenarios Algorítmicos Resueltos

Cada uno de los siguientes seis escenarios parte de una analogía intuitiva para comprender el cuello de botella, formaliza la solución técnica con su análisis de complejidad y presenta una implementación operativa en Python.

#### 2.1. Escenario 1: Detección Masiva de Duplicados y Búsquedas Repetidas (*Unique Snowflakes* y *Login Mayhem*)

Imagine que debe revisar una pila de cien mil fichas de clientes para confirmar si alguna está repetida. Si toma la primera ficha y la compara con las 99.999 restantes, y repite el proceso con la segunda, realizará miles de millones de comparaciones; en cambio, si coloca un casillero alfabético en la mesa y archiva cada ficha en su letra correspondiente, solo deberá revisar unas pocas fichas que caigan en el mismo casillero.

En *Algorithmic Thinking*, este patrón se ilustra con el problema *Unique Snowflakes* —donde se recibe un conjunto de hasta $n=100.000$ elementos y se debe determinar si existen dos idénticos— y con *Login Mayhem*, donde se verifican coincidencias exactas de contraseñas sin requerir ordenamiento. La solución ingenua mediante comparaciones por pares sobre un arreglo realiza en el peor caso un número cuadrático de verificaciones:

$$
{T}_{\text{pares}}(n)=\frac{n(n-1)}{2}\in O({n}^{2})
$$

En esta expresión, $n$ representa la cantidad total de elementos de entrada y $n-1$ corresponde a los elementos restantes con los que se compara cada registro (dividido entre $2$ para evitar comparaciones duplicadas). Cuando $n=100.000$, esta fórmula supera las $4,99\times 1{0}^{9}$ comparaciones.

Para transformar esta búsqueda lenta en una consulta rápida, se emplea una **tabla hash** (implementada en Python mediante `set` o `dict`). Como detalla *Learning Algorithms*, el rendimiento de una tabla hash depende de su factor de carga $\alpha$, definido como la razón entre la cantidad de elementos almacenados y el número de cubetas disponibles:

$$
\alpha =\frac{N}{M}
$$

Aquí, $N$ es el número de entradas guardadas en la tabla y $M$ es la capacidad total de cubetas del arreglo subyacente. Al usar encadenamiento separado (*separate chaining*), cada cubeta mantiene una lista enlazada con los elementos que colisionan en el mismo índice; si $\alpha$ se mantiene controlado, cada lista tiene en promedio una cantidad constante de elementos y el algoritmo completo opera en tiempo lineal esperado $O(n)$.

```python showLineNumbers
def detectar_duplicados_hash(coleccion):
    """Verifica si hay elementos repetidos en O(n) esperado usando tabla hash."""
    vistos = set()
    for elemento in coleccion:
        if elemento in vistos:  # Consulta promedio O(1)
            return True
        vistos.add(elemento)    # Inserción promedio O(1)
    return False


muestra = [1204, 8831, 4512, 9901, 8831, 3310]
print("¿Existen duplicados?:", detectar_duplicados_hash(muestra))
```

Si en lugar de verificar igualdad exacta el problema exigiera además consultar el elemento mínimo en cada paso, la tabla hash dejaría de ser útil y habría que combinar o cambiar hacia una estructura de prioridad.



#### 2.2. Escenario 2: Selección Repetida del Mínimo en Caminos Más Cortos (*Mice Maze* y Dijkstra)

Piense en una sala de emergencias donde llegan pacientes con distintos niveles de gravedad: si cada vez que se desocupa un médico tuviera que recorrer toda la sala preguntando a cada persona su prioridad para atender al caso más urgente, perdería tiempo valioso. Un sistema más eficiente mantiene al paciente de mayor urgencia siempre en la puerta de entrada y reorganiza únicamente una pequeña cadena jerárquica cuando alguien entra o sale.

En algoritmos sobre grafos ponderados como el de **Dijkstra** —aplicado en problemas como *Mice Maze* en *Algorithmic Thinking*—, el algoritmo necesita seleccionar repetidamente el nodo no visitado con menor tiempo o distancia acumulada. Si el estado de los nodos se recorre linealmente sobre un arreglo en cada paso, localizar el mínimo cuesta $O(V)$, llevando el algoritmo a un rendimiento cuadrático. Al sustituir esa búsqueda lineal por un **Min-Heap** (montículo binario mínimo), la propiedad de orden parcial garantiza que la raíz siempre contenga el elemento de menor clave.

Al almacenar el árbol binario completo dentro de un arreglo (como detallan *Learning Algorithms* y *Algorithmic Thinking A Problem-Based Introduction*), la altura del montículo se acota logarítmicamente a \$\\lfloor \\log\_2 n \\rfloor\$. Tanto la inserción (*swim up*, donde el nuevo elemento asciende intercambiándose con su padre si es menor) como la extracción del mínimo (*sink down*, donde la última hoja reemplaza a la raíz y desciende intercambiándose con el menor de sus hijos) se resuelven en $O(\log n)$.

```python showLineNumbers
import heapq

def dijkstra_con_min_heap(grafo, origen):
    """Calcula distancias mínimas desde 'origen' usando Min-Heap en O((V + E) log V)."""
    distancias = {nodo: float("inf") for nodo in grafo}
    distancias[origen] = 0
    cola_prioridad = [(0, origen)]  # Pares (distancia_acumulada, nodo)

    while cola_prioridad:
        dist_actual, nodo_actual = heapq.heappop(cola_prioridad)  # O(log V)
        if dist_actual > distancias[nodo_actual]:
            continue

        for vecino, peso in grafo[nodo_actual]:
            nueva_dist = dist_actual + peso
            if nueva_dist < distancias[vecino]:
                distancias[vecino] = nueva_dist
                heapq.heappush(cola_prioridad, (nueva_dist, vecino))  # O(log V)

    return distancias


red = {
    "A": [("B", 4), ("C", 2)],
    "B": [("D", 5)],
    "C": [("B", 1), ("D", 8)],
    "D": []
}
print("Distancias mínimas desde A:", dijkstra_con_min_heap(red, "A"))
```

Aunque el montículo binario resuelve de manera óptima la extracción de extremos globales, no permite consultar rápidamente el máximo o la suma dentro de un subintervalo arbitrario de un arreglo sin destruirlo.



#### 2.3. Escenario 3: Consultas Dinámicas de Rango sobre un Arreglo (*Range Maximum Query*)

Suponga que administra el registro de ventas diarias de todo un año y los directivos le piden constantemente el día de mayor venta entre dos fechas distintas, mientras usted además actualiza valores de días recientes. Recalcular el máximo día por día entre el inicio y el fin de cada consulta toma tiempo lineal, pero si precalcula resúmenes por meses, semanas y pares de días en forma de jerarquía, puede responder combinando solo unos pocos bloques ya resumidos.

En *Algorithmic Thinking A Problem-Based Introduction*, este desafío corresponde a las consultas de rango (*Range Maximum Query* o RMQ) —utilizadas, por ejemplo, en *Building Treaps* para hallar el índice del elemento máximo en un intervalo— y se resuelve mediante un **Árbol de Segmentos (Segment Tree)**. La raíz del árbol cubre el arreglo completo $[0,n-1]$; su hijo izquierdo cubre la primera mitad 
$$0, \\lfloor(n-1)/2\\rfloor
$$
 y su hijo derecho la segunda mitad, subdividiéndose recursivamente hasta llegar a hojas que representan segmentos de un único elemento.

Dado que cada nivel divide los intervalos a la mitad, la altura del árbol es de orden $\log n$ y cualquier consulta o actualización sobre un rango $[L,R]$ visita a lo sumo una cantidad constante de nodos por nivel, logrando una complejidad de $O(\log n)$. Un detalle técnico crucial señalado en la fuente es que cuando $n$ no es potencia de $2$, el árbol no es completamente lleno y $2n$ posiciones no bastan para almacenarlo en un arreglo (por ejemplo, para $n=11$ elementos se requieren $31$ nodos); por seguridad, se reserva un arreglo de tamaño $4n$.

```python showLineNumbers
class SegmentTreeMax:
    """Árbol de Segmentos que retorna (valor_maximo, indice) en rango [L, R] en O(log n)."""

    def __init__(self, datos):
        self.n = len(datos)
        self.tree = [(float("-inf"), -1)] * (4 * self.n)
        if self.n > 0:
            self._construir(datos, 1, 0, self.n - 1)

    def _construir(self, datos, nodo, izq, der):
        if izq == der:
            self.tree[nodo] = (datos[izq], izq)
            return
        mid = (izq + der) // 2
        self._construir(datos, nodo * 2, izq, mid)
        self._construir(datos, nodo * 2 + 1, mid + 1, der)
        self.tree[nodo] = max(self.tree[nodo * 2], self.tree[nodo * 2 + 1])

    def consultar_max(self, l_obj, r_obj):
        return self._consultar(1, 0, self.n - 1, l_obj, r_obj)

    def _consultar(self, nodo, izq, der, l_obj, r_obj):
        if r_obj < izq or l_obj > der:          # Sin solapamiento
            return (float("-inf"), -1)
        if l_obj <= izq and der <= r_obj:       # Cobertura total
            return self.tree[nodo]
        mid = (izq + der) // 2
        m_izq = self._consultar(nodo * 2, izq, mid, l_obj, r_obj)
        m_der = self._consultar(nodo * 2 + 1, mid + 1, der, l_obj, r_obj)
        return max(m_izq, m_der)


valores = [54, 42, 58, 49, 36, 5, 55, 56, 16, 40, 39]
st = SegmentTreeMax(valores)
max_val, max_idx = st.consultar_max(6, 10)
print(f"Rango [6, 10] -> Máximo: {max_val} en el índice {max_idx}")  # Retorna 56 en índice 7
```

Cuando las relaciones entre los datos dejan de corresponder a intervalos contiguos y pasan a modelar grupos o comunidades que se fusionan dinámicamente, se requiere una estructura especializada en particiones disjuntas.



#### 2.4. Escenario 4: Conectividad Dinámica y Agrupación de Conjuntos (*Union-Find*)

Imagine una red social donde al principio cada usuario está solo en su propio grupo y, con el paso del tiempo, se crean amistades que fusionan grupos enteros. Si alguien pregunta constantemente si dos personas pertenecen a la misma comunidad, recorrer toda la red de contactos desde cero en cada consulta sería muy lento; es mucho más rápido que cada grupo elija a un único representante y que todos apunten hacia él.

Como expone *Algorithmic Thinking A Problem-Based Introduction*, cuando un problema de grafos solo exige unir grupos (*Union*) y comprobar equivalencia o pertenencia (*Find*) —sin calcular distancias entre nodos—, construir listas de adyacencia y lanzar recorridos BFS o DFS resulta excesivo y demasiado lento. La estructura **Union-Find** (o conjuntos disjuntos) comienza con cada objeto como representante de su propio conjunto y aplica dos optimizaciones clave para mantener los árboles planos:

1. **Unión por tamaño (Union by size):** Al fusionar dos comunidades, siempre se conecta la raíz del conjunto con menor cantidad de elementos debajo de la raíz del conjunto más grande, evitando que el árbol degenere en una cadena lineal.  
2. **Compresión de caminos (Path compression):** Durante la operación `find`, cada nodo visitado en el trayecto hacia la raíz actualiza su puntero padre directamente hacia el representante final, acelerando todas las consultas posteriores.

```python showLineNumbers
class UnionFind:
    """Conjuntos disjuntos con unión por tamaño y compresión de caminos."""

    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        """Encuentra el representante del conjunto de x comprimiendo el camino."""
        raiz = x
        while self.parent[raiz] != raiz:
            raiz = self.parent[raiz]
        while self.parent[x] != raiz:
            siguiente = self.parent[x]
            self.parent[x] = raiz
            x = siguiente
        return raiz

    def union(self, a, b):
        """Une las comunidades de a y b conectando la menor a la mayor."""
        raiz_a = self.find(a)
        raiz_b = self.find(b)
        if raiz_a != raiz_b:
            if self.size[raiz_a] > self.size[raiz_b]:
                raiz_a, raiz_b = raiz_b, raiz_a
            self.parent[raiz_a] = raiz_b
            self.size[raiz_b] += self.size[raiz_a]
        return raiz_b


uf = UnionFind(7)
uf.union(1, 2)
uf.union(2, 3)
uf.union(3, 4)
print("¿1 y 4 en la misma comunidad?:", uf.find(1) == uf.find(4))
print("¿1 y 5 en la misma comunidad?:", uf.find(1) == uf.find(5))
```

No siempre es necesario crear una estructura jerárquica auxiliar cuando los datos ya residen ordenados en un arreglo y las consultas buscan un umbral o un valor exacto.



#### 2.5. Escenario 5: Búsqueda sobre Arreglos Ordenados y Factibilidad (*Cave Doors* y *Feeding Ants*)

Cuando busca una palabra en un diccionario impreso, usted no lee desde la primera página hasta encontrarla: abre el libro por la mitad y, según el orden alfabético, descarta por completo una de las dos mitades en cada paso.

La **búsqueda binaria** es una técnica de divide y vencerás (*divide and conquer*) que exige que los datos estén organizados en un **arreglo ordenado** para garantizar acceso aleatorio en $O(1)$ al punto medio, algo que una lista enlazada no ofrece. Como explican *Algorithmic Thinking* y *Learning Algorithms*, su complejidad en el peor caso —cuando el objetivo no existe— viene dada por la cantidad de veces $k$ que se puede dividir el tamaño $n$ entre $2$ hasta reducir el intervalo a $1$:

$$
\\frac{n}{2^k} \= 1 \\implies k \= \\log\_2 n
$$

En esta fórmula, $n$ es la longitud del arreglo ordenado y $k$ representa el número máximo de comparaciones necesarias. Por ejemplo, en un arreglo de más de un millón de elementos bastan alrededor de $20$ comparaciones, y en problemas de optimización como *Cave Doors* o *Feeding Ants* permite además hallar el valor mínimo o máximo factible comprobando si una solución candidata es válida. En Python es fundamental pasar los índices (`lo` y `hi`) en lugar de usar rebanadas (*slicing* como `arreglo[:mid]`), ya que copiar subarreglos tiene un costo $O(k)$ que degradaría la eficiencia logarítmica.

```python showLineNumbers
def busqueda_binaria_umbral(valores_ordenados, umbral):
    """Encuentra el primer índice cuyo valor es >= umbral en O(log n) sin slicing."""
    lo, hi = 0, len(valores_ordenados) - 1
    respuesta = -1

    while lo <= hi:
        mid = (lo + hi) // 2
        if valores_ordenados[mid] >= umbral:
            respuesta = mid
            hi = mid - 1  # Busca si existe un índice válido aún menor
        else:
            lo = mid + 1
    return respuesta


capacidades = [10, 18, 25, 34, 45, 60, 75]
idx = busqueda_binaria_umbral(capacidades, 30)
print(f"Primer umbral >= 30 en índice {idx} (valor {capacidades[idx]})")
```

Cuando el problema abandona las búsquedas por valor y exige modificar continuamente los extremos o el interior de una secuencia sin reubicar bloques enteros en memoria, los arreglos contiguos ceden su lugar a las estructuras enlazadas.


#### 2.6. Escenario 6: Ediciones Frecuentes y Acceso Restringido (Pilas, Colas y Listas Doblemente Enlazadas)

Considere un procesador de textos donde el usuario inserta y borra líneas constantemente en mitad del documento, o una pila de platos donde solo se coloca y retira el plato superior. Si guardara las líneas del documento en un arreglo rígido, insertar una línea al inicio obligaría a desplazar todas las líneas restantes; usando nodos conectados por referencias, basta con reasignar un par de enlaces.

En *Fundamentals Of Python Data Structures* y *Estructuras de datos* se distinguen tres variantes dinámicas fundamentales según la dirección y restricción de acceso:

* **Listas simplemente enlazadas y pilas (LIFO):** En una estructura simplemente enlazada, insertar o eliminar en el primer nodo cuesta $O(1)$ tanto en el mejor como en el peor caso, lo que la hace ideal para implementar **pilas** (*Stacks*) donde las operaciones `push` (apilar) y `pop` (desapilar) ocurren únicamente en el tope. Sin embargo, acceder o insertar en una posición intermedia $i$ requiere recorrer la cadena en $O(n)$.  
* **Colas (FIFO) y listas circulares:** Las **colas** (*Queues*) siguen el principio *First-In, First-Out*, insertando al final y retirando por el frente. Las **listas circulares**, donde el último nodo apunta de regreso al primero, permiten simular colas circulares y recorrer la estructura en ciclo continuo.  
* **Listas doblemente enlazadas:** Cada nodo almacena referencias tanto al nodo anterior como al siguiente. Como señala *Estructuras de datos*, resultan especialmente útiles en aplicaciones como **procesadores de textos**, donde las inserciones, borrados y movimientos de líneas en ambas direcciones son frecuentes.

```python showLineNumbers
class NodoDoble:
    def __init__(self, linea):
        self.dato = linea
        self.anterior = None
        self.siguiente = None


class BufferLineasDoble:
    """Simula inserción y recorrido bidireccional en O(1) usando nodo actual."""

    def __init__(self):
        self.cabeza = None
        self.actual = None

    def insertar_despues_actual(self, texto):
        nuevo = NodoDoble(texto)
        if self.cabeza is None:
            self.cabeza = self.actual = nuevo
            return
        siguiente = self.actual.siguiente
        nuevo.anterior = self.actual
        nuevo.siguiente = siguiente
        self.actual.siguiente = nuevo
        if siguiente is not None:
            siguiente.anterior = nuevo
        self.actual = nuevo

    def retroceder(self):
        if self.actual and self.actual.anterior:
            self.actual = self.actual.anterior
        return self.actual.dato if self.actual else None


editor = BufferLineasDoble()
editor.insertar_despues_actual("Línea 1: Introducción")
editor.insertar_despues_actual("Línea 2: Desarrollo")
print("Línea actual:", editor.actual.dato)
print("Retrocediendo a:", editor.retroceder())
```



## **Cuestionario de Autoevaluación**

Para verificar la comprensión de los criterios anteriores, resuelva los siguientes ocho ejercicios seleccionando la estructura de datos más adecuada y justificando su complejidad antes de consultar la clave de respuestas.

1. Un sistema de autenticación recibe millones de intentos de inicio de sesión y debe comprobar si cada contraseña candidata coincide exactamente con alguna almacenada en un catálogo de $100.000$ registros, sin requerir ordenamiento alfabético. ¿Qué estructura elegiría frente a un arreglo sin ordenar y por qué?  

2. En un algoritmo de rutas mínimas sobre una red de carreteras con pesos positivos (como el algoritmo de Dijkstra), en cada iteración se necesita extraer el vértice con menor distancia acumulada y actualizar las distancias de sus vecinos. ¿Qué estructura optimiza esta cola de prioridad y cuál es su complejidad por operación?  

3. Se dispone de un arreglo estático de $n=11$ elementos con puntuaciones numéricas y se requieren miles de consultas para obtener el índice del valor máximo en cualquier subintervalo $[L,R]$. ¿Qué estructura debe construirse sobre el arreglo y qué tamaño seguro debe asignarse al almacenamiento auxiliar?  

4. Un juego en línea gestiona $N$ jugadores que forman clanes dinámicamente mediante fusiones; la operación más frecuente es consultar si dos jugadores pertenecen al mismo clan, sin importar la ruta de amistades entre ellos. ¿Conviene usar listas de adyacencia con BFS o *Union-Find*? Justifique su respuesta.  

5. Se tiene una lista ordenada de $1.000.000$ de identificadores almacenada en una **lista doblemente enlazada** y otra copia en un **arreglo contiguo**. ¿En cuál de las dos es viable aplicar búsqueda binaria en $O(\log n)$ y por qué falla la eficiencia en la otra?  

6. En una tabla hash implementada con encadenamiento separado (*separate chaining*) de capacidad $M=1.000$ cubetas, se insertan $N=10.000$ claves. ¿Cuánto vale el factor de carga $\alpha$ y qué ocurre si se hubiera utilizado direccionamiento abierto (*open addressing*) con $N>M$?  

7. Al implementar una pila (*Stack*) sobre un arreglo con capacidad máxima fija de $C$ elementos, ¿qué dos condiciones de error clásicas deben validarse al ejecutar `push` y `pop` respectivamente?  

8. Compare el consumo de memoria y el tiempo de acceso por índice $i$ entre un arreglo dinámico y una lista doblemente enlazada de $n$ elementos.


### Clave de Respuestas y Razonamiento

Las siguientes soluciones contrastan cada escenario del cuestionario con los principios y análisis de complejidad establecidos en las fuentes del programa.

1. **Tabla Hash (set / dict):** Un arreglo sin ordenar obliga a realizar búsquedas secuenciales en $O(n)$ en el peor caso. Como se demuestra en *Unique Snowflakes* y *Login Mayhem* (*Algorithmic Thinking*), una tabla hash convierte la búsqueda repetida en una operación de tiempo esperado constante $O(1)$, reduciendo el procesamiento total a $O(n)$ siempre que se controle el factor de carga.  

2. **Min-Heap (Montículo Binario Mínimo):** Extraer el mínimo de un arreglo o lista simple exige tiempo lineal $O(n)$ por iteración. Un Min-Heap mantiene el elemento mínimo en la raíz y ejecuta tanto la extracción (`heappop`) como la inserción (`heappush`) en $O(\log V)$ gracias a su altura logarítmica.  

3. **Árbol de Segmentos (Segment Tree) con arreglo de tamaño** $4n$**:** Permite responder consultas RMQ (devolviendo el índice del máximo o su valor) en tiempo $O(\log n)$ por consulta. Como advierte *Algorithmic Thinking A Problem-Based Introduction*, cuando $n=11$ no es potencia de $2$, el árbol no es completo y $2n=22$ posiciones son insuficientes (se llegan a requerir $31$ índices), por lo que la regla segura es reservar un arreglo de $4n=44$ posiciones.  

4. **Union-Find (con unión por tamaño y compresión de caminos):** Cuando el problema solo requiere operaciones *Union* y *Find* para verificar pertenencia a la misma componente o clase de equivalencia, *Union-Find* resuelve ambas en tiempo prácticamente constante. Usar listas de adyacencia y recorridos BFS/DFS en cada consulta implicaría un costo lineal excesivo respecto al tamaño de la componente.  

5. **En el arreglo contiguo:** La búsqueda binaria depende de acceder al punto medio `mid` en tiempo constante $O(1)$. En una lista doblemente enlazada, desplazarse hasta la posición intermedia cuesta $O(n)$ pasos siguiendo referencias, lo que destruye la ventaja logarítmica de la búsqueda binaria.  

6. **Factor de carga** $\alpha =10$**:** Según $\alpha =N/M=10.000/1.000=10$, en encadenamiento separado cada cubeta aloja en promedio una lista enlazada de $10$ elementos y la tabla sigue funcionando. En cambio, con direccionamiento abierto (*open addressing*) todos los registros residen dentro de las $M$ celdas del arreglo, por lo que es imposible almacenar $N>M$ elementos sin redimensionar previamente la tabla.  

7. **Desbordamiento (Overflow) y subdesbordamiento (Underflow):** Como se define en *Estructuras de datos*, intentar insertar (`push`) cuando la pila alcanzó su límite físico produce un *overflow*, mientras que intentar retirar (`pop`) cuando la pila está vacía genera un error de *underflow*.  

8. **Equilibrio entre acceso y memoria adicional:** El arreglo permite acceso directo por índice en $O(1)$ en el mejor y peor caso, aunque puede mantener celdas vacías reservadas sin usar. La lista doblemente enlazada no desperdicia celdas vacías para capacidad futura, pero su acceso por posición $i$ cuesta $O(n)$ en promedio y consume $2n$ celdas adicionales de memoria exclusivamente para almacenar las referencias al nodo anterior y siguiente.



### Glosario de Términos Clave

Este glosario reúne los conceptos fundamentales utilizados a lo largo de la guía según las definiciones de los textos de referencia.

* **Arreglo (Array):** Colección finita, homogénea y ordenada de elementos almacenados en un bloque de memoria contigua que permite acceso aleatorio por índice en $O(1)$.  

* **Árbol Binario de Búsqueda (BST):** Árbol binario en el que todo valor del subárbol izquierdo de un nodo $n$ es menor o igual que el valor de $n$, y todo valor del subárbol derecho es mayor o igual que el valor de $n$.  

* **Árbol de Segmentos (Segment Tree):** Estructura arbórea binaria almacenada normalmente en un arreglo de tamaño $4n$ que divide intervalos recursivamente para responder consultas de rango y actualizaciones en $O(\log n)$.  

* **Cola (Queue):** Lista de acceso restringido regida por el principio FIFO (*First-In, First-Out*), donde las inserciones ocurren por el final y las extracciones por el frente.  

* **Factor de Carga (**$\alpha$**):** Métrica de ocupación de una tabla hash calculada como $\alpha =N/M$, donde $N$ es el número de elementos almacenados y $M$ la cantidad de cubetas.  

* **Lista Doblemente Enlazada:** Estructura dinámica lineal donde cada nodo mantiene el dato junto con dos referencias: una al nodo anterior y otra al nodo siguiente, permitiendo recorridos bidireccionales. 

* **Montículo Binario (Heap):** Árbol binario completo que cumple la propiedad de orden del montículo (en un Min-Heap cada padre es menor o igual que sus hijos; en un Max-Heap es mayor o igual) y se almacena eficientemente en un arreglo.  

* **Pila (Stack):** Lista de acceso restringido bajo el principio LIFO (*Last-In, First-Out*), donde tanto el apilado (`push`) como el desapilado (`pop`) ocurren exclusivamente en el extremo llamado tope o cima.  

* **Tabla Hash:** Estructura asociativa que aplica una función hash sobre una clave para calcular el índice de una cubeta en un arreglo, logrando búsquedas e inserciones en tiempo esperado $O(1)$.  

* **Union-Find (Conjuntos Disjuntos):** Estructura diseñada para mantener colecciones de objetos divididos en conjuntos disjuntos mediante un nodo representante, optimizada mediante unión por tamaño y compresión de caminos.

