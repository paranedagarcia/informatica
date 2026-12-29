---
id: arbol-binario
title: "Arbol binario"
sidebar_label: "📄 Árbol binario"
description: "Árbol binario de búsqueda"
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **Árbol binario de búsqueda**

Un **Árbol Binario de Búsqueda** (**ABB**, o **BST** por sus siglas en inglés, *Binary Search Tree*) funciona de manera similar a una guía telefónica interactiva o a un juego de «adivina el número» organizado por niveles: en cada paso miras una tarjeta y, si el valor que buscas es menor, tomas el camino de la izquierda; si es mayor, tomas el camino de la derecha. De este modo, en cada decisión descartas toda una mitad de posibilidades sin tener que revisar los elementos uno por uno.

Desde una perspectiva técnica, un BST es una **estructura de datos recursiva y jerárquica** basada en nodos, donde cada nodo almacena un dato (o par clave-valor) junto con referencias a un subárbol izquierdo (`left`) y un subárbol derecho (`right`). Su característica definitoria es una **propiedad global de ordenamiento** que se cumple en todo nodo $n$:

* Todos los valores alojados en el **subárbol izquierdo** de $n$ son menores (o menores o iguales, según la convención) que el valor almacenado en $n$.
* Todos los valores alojados en el **subárbol derecho** de $n$ son mayores (o mayores o iguales) que el valor almacenado en $n$.

El objetivo principal de un BST es replicar la eficiencia de la búsqueda binaria sobre un arreglo ordenado ($O(\log N)$), pero permitiendo realizar **inserciones y eliminaciones rápidas** sin necesidad de desplazar elementos contiguos en memoria.



### Operaciones Fundamentales

#### 1. Búsqueda (`find` / `in`)
Partiendo desde el nodo **raíz**, se compara el valor buscado con el valor del nodo actual:
* Si coinciden, se retorna el elemento encontrado.
* Si el valor buscado es menor, la búsqueda desciende de forma recursiva por el subárbol izquierdo.
* Si es mayor, desciende por el subárbol derecho.
* Si se alcanza una referencia vacía (`None`), el elemento no pertenece al árbol.

#### 2. Inserción (`insert` / `add`)
Toda inserción en un BST clásico ocurre siempre creando un **nuevo nodo hoja**:
1. Si el árbol está vacío, el nuevo elemento se convierte en la raíz.
2. En caso contrario, se desciende comparando el valor a insertar contra cada nodo (hacia la izquierda si es menor o igual; hacia la derecha si es mayor) hasta encontrar un enlace vacío (`None`), punto en el cual se enlaza el nuevo nodo.

#### 3. Eliminación (`remove`)
Es la operación más delicada porque debe retirar el nodo manteniendo intacta la propiedad de ordenamiento del BST. Tras localizar el nodo objetivo, se presentan tres situaciones:
* **Sin hijos (nodo hoja) o con un único hijo:** Se reconecta directamente la referencia del nodo padre hacia el único hijo existente (o hacia `None` si era hoja).

* **Con dos hijos:** Se sustituye el valor del nodo a eliminar por el **mayor valor de su subárbol izquierdo** (o, equivalentemente, por el **menor valor de su subárbol derecho**), y luego se elimina ese nodo sustituto de su posición original en dicho subárbol.

#### 4. Recorridos del Árbol
Existen cuatro recorridos estándar en árboles binarios: **preorden**, **inorden**, **postorden** y **por niveles** (*level order*). En un BST destacan especialmente:
* **Inorden (*Inorder*):** Visita primero todo el subárbol izquierdo, luego el nodo actual y finalmente el subárbol derecho. Gracias a la propiedad del BST, este recorrido entrega **todos los elementos en orden ascendente** en tiempo $O(N)$.

* **Preorden (*Preorder*):** Visita el nodo padre antes que a sus hijos izquierdo y derecho. Resulta ideal para copiar o guardar la estructura de un BST en un archivo preservando su forma original al reconstruirlo (mientras que guardarlo en inorden produciría luego un árbol lineal degenerado al reinsertar los datos ordenados).

* **Postorden (*Postorder*):** Visita todos los hijos antes que al padre, utilizado habitualmente para evaluar árboles de expresión.



### Ejemplo Práctico en Python y Visualización Gráfica

El siguiente código implementa un BST en Python basado en nodos y referencias, construye el árbol con la secuencia ``, inserta el valor `29` como nuevo nodo hoja, realiza una búsqueda y recorre el árbol en **inorden**:

```python
class BinaryNode:
    """Nodo individual de un Árbol Binario de Búsqueda."""
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class BinarySearchTree:
    """Implementación enlazada de un Árbol Binario de Búsqueda (BST)."""
    def __init__(self):
        self.root = None

    def insert(self, val):
        """Inserta un valor manteniendo la propiedad del BST: O(h)."""
        self.root = self._insert(self.root, val)

    def _insert(self, node, val):
        if node is None:
            return BinaryNode(val)
        if val <= node.value:
            node.left = self._insert(node.left, val)
        else:
            node.right = self._insert(node.right, val)
        return node

    def search(self, val):
        """Busca un valor descendiendo según comparaciones: O(h)."""
        actual = self.root
        while actual is not None:
            if val == actual.value:
                return True
            elif val < actual.value:
                actual = actual.left
            else:
                actual = actual.right
        return False

    def inorder(self):
        """Generador que retorna los valores en orden ascendente: O(N)."""
        yield from self._inorder(self.root)

    def _inorder(self, node):
        if node is not None:
            yield from self._inorder(node.left)
            yield node.value
            yield from self._inorder(node.right)

# Construcción e inserción paso a paso
bst = BinarySearchTree()
for numero in:
    bst.insert(numero)

# Insertar 29: 29 > 19 (der) -> 29 <= 53 (izq) -> 29 > 26 (der, nuevo nodo hoja)
bst.insert(29)

print("¿Existe 26 en el BST?:", bst.search(26))           # True
print("¿Existe 40 en el BST?:", bst.search(40))           # False
print("Recorrido inorden:", list(bst.inorder()))           #
```

📊 En tu panel de Studio se ha generado la visualización **`bst_estructura_complejidad.png`**, que muestra en el panel izquierdo la ruta exacta de comparaciones al insertar el nodo hoja `29` sobre este árbol, y en el panel derecho la diferencia en cantidad de comparaciones entre un BST completo y uno degenerado.



### Análisis de Complejidad Algorítmica

El rendimiento de las operaciones de búsqueda, inserción y eliminación depende directamente de la **altura $h$** del árbol (el número de enlaces desde la raíz hasta el nodo hoja más lejano; la altura de una hoja es $0$ y la de una referencia `None` es $-1$). En términos generales, todas estas operaciones tienen una complejidad de **$O(h)$**:

* **Mejor caso (árbol completo o balanceado):** Un árbol binario completo de altura $h = k - 1$ logra almacenar la máxima cantidad posible de nodos con la menor altura:

    $$
    N = 2^k - 1 \implies h = \log_2(N + 1) - 1
    $$

  * **$N$**: Cantidad total de nodos almacenados en el árbol.
  * **$k$**: Número de niveles del árbol (o número máximo de nodos visitados desde la raíz hasta una hoja).
  * **$h$**: Altura de la raíz; por ejemplo, para $N = 63$ nodos, la altura es $h = 5$ y cualquier búsqueda requiere como máximo $6$ comparaciones, garantizando un rendimiento logarítmico **$O(\log N)$**.

* **Peor caso (árbol degenerado / desbalanceado):** La forma del BST depende completamente del orden en que se insertan y eliminan los datos. Si los elementos se insertan ya ordenados (de forma ascendente o descendente), cada nodo solo tendrá un hijo y el árbol se convertirá en una cadena lineal de altura $h = N - 1$, degradando la búsqueda, inserción y eliminación a tiempo lineal **$O(N)$**.

| Operación en BST | Árbol Balanceado | Árbol Degenerado (Peor Caso) | Motivo técnico |
| :--- | :---: | :---: | :--- |
| **Búsqueda** (`search`) | $O(\log N)$ | $O(N)$ | Realiza a lo sumo $h + 1$ comparaciones. |
| **Inserción** (`insert`) | $O(\log N)$ | $O(N)$ | Busca el enlace nulo adecuado donde colgar la nueva hoja ($O(h)$). |
| **Eliminación** (`remove`) | $O(\log N)$ | $O(N)$ | Ubica el nodo, busca su sucesor/predecesor y reenlaza ($O(h)$). |
| **Recorrido inorden** | $O(N)$ | $O(N)$ | Visita cada uno de los $N$ nodos exactamente una vez. |

🔄 Como el orden de llegada de los datos puede desequilibrar un BST simple, ¿te gustaría que exploremos cómo los **árboles autobalanceados (como los árboles AVL)** detectan este desequilibrio y aplican **rotaciones** para garantizar siempre el rendimiento $O(\log N)$?


## **Tipos de recorridos**

Un **recorrido** (*traversal*) de un árbol es el proceso sistemático que permite visitar una sola vez cada uno de los nodos de la estructura para examinar el conjunto completo.

En términos sencillos, si el árbol fuera una empresa o un libro con capítulos y subcapítulos, recorrerlo consiste en decidir **en qué orden visitas al jefe (la raíz) respecto a sus equipos (subárboles izquierdo y derecho)**, o si prefieres **revisar piso por piso** de arriba hacia abajo.

Además del recorrido **inorden** (el más habitual en un BST porque devuelve sus elementos en orden ascendente), existen otros **tres recorridos estándar** —completando así los **cuatro tipos principales** en árboles binarios y BST—:

---

### 1. Recorrido en Preorden (*Preorder* / Prefijo)
* **Idea simple:** Primero lees el título del capítulo (la raíz), luego entras a revisar todo lo que hay a la izquierda y finalmente todo lo que hay a la derecha.
* **Definición técnica:** Visita primero el nodo raíz, luego recorre recursivamente el subárbol izquierdo y, por último, recorre recursivamente el subárbol derecho.
* **Implementación y variantes:** Aunque suele escribirse de forma recursiva, en recorridos frecuentes puede implementarse de manera **iterativa utilizando una pila (*stack*)** para recordar los retornos hacia los nodos padre.
* **Uso principal:** Resulta útil para **copiar un árbol binario** conservando su estructura y para generar la **notación prefija** de un árbol de expresión.

---

### 2. Recorrido en Postorden (*Postorder* / Postfijo)
* **Idea simple:** Primero terminas todas las tareas de los subordinados (subárboles izquierdo y derecho) y solo al final procesas al jefe (la raíz).
* **Definición técnica:** Recorre recursivamente el subárbol izquierdo, luego recorre recursivamente el subárbol derecho y finalmente visita el nodo raíz.
* **Uso principal:** Como garantiza visitar todos los hijos antes que al nodo padre, se utiliza para **evaluar árboles de expresión** y producir expresiones en **notación postfija**.

---

### 3. Recorrido por Niveles (*Level Order* / en Anchura)
* **Idea simple:** Es como leer las líneas de texto de una página: lees todo el primer renglón (nivel 0), luego todo el segundo renglón de izquierda a derecha (nivel 1), y así sucesivamente.
* **Definición técnica:** Comenzando en el nivel $0$ (la raíz), visita todos los nodos de cada nivel en orden de izquierda a derecha antes de descender al nivel siguiente.
* **Implementación con cola (*queue*):** A diferencia de los recorridos anteriores (que siguen una exploración en profundidad), el recorrido por niveles emplea una estrategia iterativa con una **cola (*queue*)**:
  1. Se inserta la raíz en la cola (si el árbol no está vacío).
  2. Mientras la cola no esté vacía, se extrae el nodo del frente, se registra su dato y se encolan sus hijos izquierdo y derecho (si existen).
* **Relación con grafos:** Este mecanismo es equivalente al **recorrido en anchura (*Breadth-First Traversal* / BFS)** en grafos.



### Implementación

Extendiendo la estructura de nodos del BST vista anteriormente (`BinaryNode` con atributos `value`, `left` y `right`), así se implementan estos tres recorridos siguiendo los algoritmos descritos:

```python
from collections import deque

def preorder(node, resultado=None):
    """Preorden (Raíz -> Izquierda -> Derecha): útil para copiar el árbol."""
    if resultado is None:
        resultado = []
    if node is not None:
        resultado.append(node.value)
        preorder(node.left, resultado)
        preorder(node.right, resultado)
    return resultado

def postorder(node, resultado=None):
    """Postorden (Izquierda -> Derecha -> Raíz): hijos antes que el padre."""
    if resultado is None:
        resultado = []
    if node is not None:
        postorder(node.left, resultado)
        postorder(node.right, resultado)
        resultado.append(node.value)
    return resultado

def levelorder(root):
    """Por niveles (Nivel 0, Nivel 1, ... de izquierda a derecha) usando una cola."""
    resultado = []
    if root is None:
        return resultado
    cola = deque([root])
    while cola:
        actual = cola.popleft()
        resultado.append(actual.value)
        if actual.left is not None:
            cola.append(actual.left)
        if actual.right is not None:
            cola.append(actual.right)
    return resultado
```

---

### Resumen Comparativo de los 4 Recorridos

Si tomamos como ejemplo el BST formado por los valores `D` (raíz), `B` y `F` (nivel 1), y `A`, `C`, `E`, `G` (nivel 2):

| Recorrido | Orden de visita | Resultado en el ejemplo | Estructura auxiliar típica | Aplicación característica |
| :--- | :--- | :---: | :--- | :--- |
| **Inorden** *(referencia)* | Izquierda $\rightarrow$ Raíz $\rightarrow$ Derecha | `A B C D E F G` | Pila de llamadas (recursión) | Obtener elementos del BST ordenados. |
| **Preorden** | Raíz $\rightarrow$ Izquierda $\rightarrow$ Derecha | `D B A C F E G` | Recursión o Pila (*stack*) | Copiar un árbol / notación prefija. |
| **Postorden** | Izquierda $\rightarrow$ Derecha $\rightarrow$ Raíz | `A C B E G F D` | Recursión | Evaluar expresiones / notación postfija. |
| **Por niveles** | Nivel $0, 1, 2, \dots$ de izquierda a derecha | `D B F A C E G` | Cola (*queue*) | Procesar por capas (equivalente a BFS). |

Los cuatro recorridos visitan exactamente los $N$ nodos del árbol una sola vez.

🔄 Si quieres, podemos ver la **versión iterativa del recorrido en preorden usando una pila (`stack`)** o analizar cómo los **árboles de expresión** aprovechan el postorden para evaluar operaciones matemáticas paso a paso.