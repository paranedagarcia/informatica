---
id: arboles
title: "Árboles"
sidebar_label: "📄 Introducción"
description: "Árboles"
slug: introduccion
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **Qué es un árbol**

En términos sencillos, un **árbol** en computación funciona como un **árbol genealógico** o un **árbol botánico invertido**: tiene una única **raíz** en la parte superior, de la cual se desprenden **ramas** hacia abajo que terminan en **hojas**. A diferencia de las estructuras lineales (como listas o colas), donde cada elemento va estrictamente uno detrás de otro, en un árbol un elemento puede ramificarse hacia varios elementos debajo de él.

Desde una perspectiva técnica, un árbol es una **estructura de datos dinámica, no lineal, jerárquica y recursiva** aplicada sobre una colección de elementos llamados **nodos**, conectados entre sí mediante **aristas**. Su organización puede formularse mediante dos definiciones formales complementarias:

1. **Definición basada en nodos y aristas:** Un árbol consta de un conjunto de nodos y un conjunto de aristas que conectan pares de nodos, cumpliendo tres propiedades: existe un único nodo designado como **raíz**; todo nodo $n$ distinto de la raíz está conectado por una arista entrante desde exactamente un único nodo padre $p$; y existe un **camino único** desde la raíz hasta cada nodo del árbol.
2. **Definición recursiva:** Un árbol está **vacío**, o bien consiste en un nodo raíz conectado mediante aristas a cero o más **subárboles**, cada uno de los cuales es a su vez un árbol. Esta naturaleza recursiva hace que sea muy natural escribir algoritmos recursivos para manipularlo.

---

### Estructura y Vocabulario Fundamental

La terminología de los árboles combina conceptos biológicos, genealógicos y geométricos. Cada componente estructural cumple un rol preciso:

* **Nodo (*Node*):** Unidad fundamental que almacena la información principal —habitualmente llamada **clave** (*key*)— junto con posibles datos adicionales (*payload*) y referencias hacia sus descendientes.
* **Arista o Rama (*Edge / Branch / Link*):** Línea o enlace que conecta un nodo padre con un nodo hijo, representando su relación jerárquica.
* **Raíz (*Root*):** Único nodo situado en la cima del árbol; no tiene padre ni aristas entrantes.
* **Padre e Hijo (*Parent & Child*):** Un nodo es **padre** de los nodos a los que se conecta directamente hacia abajo mediante aristas salientes, y esos nodos son sus **hijos**. Mientras un nodo puede tener múltiples hijos, todo nodo debajo de la raíz tiene **exactamente un padre**.
* **Hermanos (*Siblings*):** Nodos que comparten el mismo padre.
* **Nodo Hoja o Externo (*Leaf*):** Nodo terminal que no tiene hijos (su grado es $0$).
* **Nodo Interno (*Interior node*):** Todo nodo que tiene al menos un hijo.
* **Grado (*Degree*):** Número de hijos directos que posee un nodo; el **grado del árbol** corresponde al mayor grado entre todos sus nodos.
* **Antecesor y Descendiente (*Ancestor & Descendant*):** Un nodo $A$ es antecesor de $B$ si existe una ruta descendente de $A$ hacia $B$ (su padre, el padre de su padre, etc., hasta la raíz); inversamente, los descendientes de un nodo son sus hijos, los hijos de sus hijos y así sucesivamente hasta las hojas.
* **Camino (*Path*) y Longitud de camino:** Secuencia ordenada de nodos conectados por aristas; la longitud del camino es el número de aristas que lo componen.
* **Nivel o Profundidad (*Level / Depth*):** Número de aristas en el camino desde la raíz hasta un nodo. Por definición, la raíz se encuentra en el **nivel $0$**, sus hijos directos en el **nivel $1$**, y así sucesivamente. Al conjunto de nodos con la misma profundidad se le denomina también *generación*.
* **Altura (*Height*):** Longitud del camino más largo del árbol, equivalente al nivel máximo alcanzado por cualquier nodo u hoja. Por convención, un árbol con un único nodo tiene altura $0$ y un árbol vacío tiene altura $-1$.
* **Subárbol (*Subtree*):** Árbol formado por un nodo cualquiera y todos sus descendientes.

#### Ejemplo de representación básica en Python

En un **árbol binario** —caso particular donde cada nodo tiene como máximo **dos hijos**, denominados hijo izquierdo y derecho—, la estructura se modela mediante nodos y referencias donde los atributos apuntan a otras instancias de la misma clase:

```python
class BinaryTree:
    """Representación recursiva de un nodo de árbol binario con referencias."""
    def __init__(self, root_key):
        self.key = root_key        # Dato o clave almacenada en el nodo
        self.left_child = None     # Referencia al subárbol izquierdo
        self.right_child = None    # Referencia al subárbol derecho

# Construcción manual de una jerarquía simple
raiz = BinaryTree("A")
raiz.left_child = BinaryTree("B")
raiz.right_child = BinaryTree("C")
raiz.left_child.left_child = BinaryTree("D")
```

---

### Aplicaciones Principales en Computación

Los árboles se utilizan en áreas centrales de la informática como sistemas operativos, gráficos por computadora, bases de datos, compiladores y redes de computadoras. Sus aplicaciones más destacadas incluyen:

1. **Sistemas de archivos y directorios:** Las carpetas y archivos en un sistema operativo se estructuran como un árbol a partir del directorio raíz (`/`). Las carpetas con contenido son nodos internos y los archivos (o carpetas vacías) son hojas. Esta jerarquía permite que la ruta desde la raíz identifique de forma única a cada archivo y posibilita mover subárboles completos (carpetas con todo su contenido) sin afectar su estructura interna.
2. **Páginas web y documentos estructurados (HTML):** El código fuente de una página web en HTML forma un árbol donde cada nivel refleja el nivel de anidamiento de sus etiquetas (por ejemplo, `<html>` como raíz con hijos `<head>` y `<body>`). De forma similar, se utilizan para modelar la estructura jerárquica de un libro en capítulos y secciones.
3. **Análisis sintáctico (*Parsing*) y Árboles de Expresión:** Los compiladores, intérpretes y calculadoras construyen **árboles de análisis sintáctico** (*parse trees*) para representar la gramática de oraciones o expresiones matemáticas. En un **árbol de expresión**, los nodos internos contienen operadores y las hojas almacenan los operandos numéricos, permitiendo validar la sintaxis y evaluar el resultado recursivamente o mediante recorrido en postorden.
4. **Búsqueda rápida y colecciones ordenadas:** Los **Árboles Binarios de Búsqueda (BST)** y sus variantes autobalanceadas (como **AVL** y **Rojo-Negro**) organizan los datos manteniendo los valores menores a la izquierda y mayores a la derecha, permitiendo búsquedas e inserciones eficientes e implementaciones de mapas o tablas de símbolos.
5. **Bases de datos y sistemas de almacenamiento:** Los **árboles B y B+** son estructuras derivadas diseñadas específicamente para gestionar índices en bases de datos y sistemas de archivos.
6. **Colas de prioridad y ordenamiento:** Los **montículos (*heaps*)** son árboles binarios completos que mantienen los valores extremos cerca de la raíz, sirviendo como base para implementar colas de prioridad y el algoritmo de ordenamiento *Heapsort* en tiempo $O(n \log n)$.
7. **Consultas de rango y conjuntos disjuntos:** Los **árboles de segmentos (*segment trees*)** dividen un arreglo en intervalos para responder consultas de rango rápidamente, mientras que la estructura **Union-Find** utiliza árboles (donde cada raíz actúa como representante) para unir y consultar comunidades disjuntas con gran eficiencia.
8. **Procesamiento espacial, taxonomías y toma de decisiones:** Estructuras como los **árboles $R$, $R^*$, $k$-d, *Quadtrees* y *Octrees*** particionan el espacio para procesar información espacial; además, los árboles generales y binarios modelan clasificaciones taxonómicas (donde el camino raíz-hoja identifica cada especie) y procesos de toma de decisiones.

---

🌳 Si deseas continuar armando el manual de estudio, podemos profundizar en cómo se implementa en Python un **árbol general ($n$-ario)** con múltiples hijos por nodo o revisar los **árboles de expresión** paso a paso para evaluar fórmulas matemáticas.


## **Implementar un árbol $n$-ario**

En términos sencillos, un **árbol general** (o **árbol $n$-ario**) es como el organigrama de una empresa o el índice de un libro: un capítulo puede tener 2 secciones, otro puede tener 5 y otro ninguna, sin estar limitado a tener solo dos ramas como ocurre en un árbol binario.

Desde una perspectiva técnica, un **árbol $n$-ario** es una estructura de datos dinámica, no lineal y recursiva en la que **cada nodo puede tener un número variable e indeterminado $N$ de nodos hijos**, el cual puede ser distinto para cada nodo. Sus hijos se consideran organizados de izquierda a derecha —desde el primer hijo hasta el último— y, al igual que en cualquier árbol, todo nodo debajo de la raíz tiene exactamente un único padre. Para recorrer o acceder a toda la estructura, basta con mantener una única referencia al **nodo raíz**.

En tu panel de Studio se ha generado la visualización **`arbol_n_ario_estructura.png`**, que contrasta la jerarquía lógica de un árbol $n$-ario con las dos formas principales de representarlo en memoria.


Al llevar esta estructura a Python, existen **tres técnicas de implementación** principales, dependiendo de si buscas flexibilidad orientada a objetos, tamaño fijo por nodo o simplicidad prototípica:

### Lista dinámica de hijos
**(Enfoque estándar en Python)**

El enfoque de **nodos y referencias** sigue el paradigma orientado a objetos definiendo una clase cuyos atributos enlazan a otras instancias de la misma clase. Para generalizarlo de un árbol binario a uno $n$-ario, en lugar de usar dos atributos fijos (`left_child` y `right_child`), cada nodo almacena su información y una **colección dinámica (una `list` en Python) de referencias a sus hijos**.

* **Ventaja:** Permite agregar cualquier cantidad de hijos a un nodo sin desperdiciar memoria en enlaces nulos y acceder al $k$-ésimo hijo directamente mediante su índice en la lista.
* **Recorridos:** Cualquier operación recursiva —como contar descendientes o recorrer el árbol— simplemente itera sobre la lista de hijos del nodo actual.

```python
from collections import deque

class NodoNario:
    """Nodo de un árbol general con lista dinámica de hijos."""
    def __init__(self, info):
        self.info = info
        self.children = []  # Colección de referencias a nodos hijos

    def agregar_hijo(self, nodo_hijo):
        self.children.append(nodo_hijo)
        return nodo_hijo

class ArbolNario:
    """Árbol n-ario administrado desde la referencia a su raíz."""
    def __init__(self, raiz_info):
        self.root = NodoNario(raiz_info)

    def preorden(self, nodo=None, resultado=None):
        """Visita el nodo actual y luego recursivamente cada uno de sus hijos."""
        if resultado is None:
            resultado = []
            nodo = self.root
        if nodo is not None:
            resultado.append(nodo.info)
            for hijo in nodo.children:
                self.preorden(hijo, resultado)
        return resultado

    def postorden(self, nodo=None, resultado=None):
        """Visita primero todos los hijos y al final el nodo padre."""
        if resultado is None:
            resultado = []
            nodo = self.root
        if nodo is not None:
            for hijo in nodo.children:
                self.postorden(hijo, resultado)
            resultado.append(nodo.info)
        return resultado

    def por_niveles(self):
        """Recorrido en anchura (nivel por nivel) usando una cola."""
        resultado = []
        if self.root is None:
            return resultado
        cola = deque([self.root])
        while cola:
            actual = cola.popleft()
            resultado.append(actual.info)
            for hijo in actual.children:
                cola.append(hijo)
        return resultado

# Construcción del árbol de un libro (grado variable por nodo: 3, 2, 3, 0)
libro = ArbolNario("Libro")
cap1 = libro.root.agregar_hijo(NodoNario("Cap. 1"))
cap2 = libro.root.agregar_hijo(NodoNario("Cap. 2"))
cap3 = libro.root.agregar_hijo(NodoNario("Cap. 3"))

cap1.agregar_hijo(NodoNario("1.1"))
cap1.agregar_hijo(NodoNario("1.2"))

cap2.agregar_hijo(NodoNario("2.1"))
cap2.agregar_hijo(NodoNario("2.2"))
cap2.agregar_hijo(NodoNario("2.3"))

print("Preorden:", libro.preorden())
print("Postorden:", libro.postorden())
print("Por niveles:", libro.por_niveles())
```

### Primer Hijo – Siguiente Hermano 
**(`| Hijo | info | hermano |`)**

Esta técnica clásica permite representar cualquier árbol $n$-ario utilizando **una estructura de nodo de tamaño fijo con exactamente dos referencias**:
* **`first_child` (`Hijo`):** Apunta únicamente al **primer hijo** (el de más a la izquierda) del nodo actual.
* **`next_sibling` (`hermano`):** Apunta al **siguiente hermano** en el mismo nivel, formando una lista enlazada horizontal entre los hijos de un mismo padre.

Sobre esta representación, los tres recorridos clásicos en profundidad se definen siguiendo la pareja `(Hijo, hermano)`:
* **Preorden:** Visita al padre, recorre el primer hijo en preorden y luego al hermano en preorden.
* **Inorden:** Recorre el primer hijo en inorden, visita al padre y luego al hermano en inorden.
* **Postorden:** Recorre el hijo en postorden, luego al hermano en postorden y finalmente visita al padre.

```python
class NodoHijoHermano:
    """Nodo n-ario de tamaño fijo: | first_child | info | next_sibling |."""
    def __init__(self, info):
        self.info = info
        self.first_child = None
        self.next_sibling = None

    def agregar_hijo(self, info_hijo):
        """Inserta un nuevo hijo al final de la cadena de hermanos."""
        nuevo = NodoHijoHermano(info_hijo)
        if self.first_child is None:
            self.first_child = nuevo
        else:
            actual = self.first_child
            while actual.next_sibling is not None:
                actual = actual.next_sibling
            actual.next_sibling = nuevo
        return nuevo

def preorden_hh(nodo):
    """Preorden: visita padre -> primer hijo -> siguiente hermano."""
    if nodo is None:
        return []
    return [nodo.info] + preorden_hh(nodo.first_child) + preorden_hh(nodo.next_sibling)

def inorden_hh(nodo):
    """Inorden: primer hijo -> visita padre -> siguiente hermano."""
    if nodo is None:
        return []
    return inorden_hh(nodo.first_child) + [nodo.info] + inorden_hh(nodo.next_sibling)

def postorden_hh(nodo):
    """Postorden: primer hijo -> siguiente hermano -> visita padre."""
    if nodo is None:
        return []
    return postorden_hh(nodo.first_child) + postorden_hh(nodo.next_sibling) + [nodo.info]

# Construcción equivalente con nodos de 2 enlaces fijos
raiz_hh = NodoHijoHermano("Libro")
c1 = raiz_hh.agregar_hijo("Cap. 1")
c2 = raiz_hh.agregar_hijo("Cap. 2")
raiz_hh.agregar_hijo("Cap. 3")

c1.agregar_hijo("1.1")
c1.agregar_hijo("1.2")

print("Preorden (Hijo-Hermano):", preorden_hh(raiz_hh))
print("Inorden  (Hijo-Hermano):", inorden_hh(raiz_hh))
print("Postorden(Hijo-Hermano):", postorden_hh(raiz_hh))
```


### Lista de Listas (*List of Lists*)

Python también permite modelar un árbol sin definir clases utilizando **listas anidadas**. En esta técnica recursiva, el primer elemento de una lista (`lista`) almacena el valor de la raíz del subárbol y los elementos posteriores son listas que representan cada subárbol hijo. Una de las propiedades destacadas de este enfoque es que **se generaliza de forma natural a árboles con cualquier cantidad de subárboles**: agregar un nuevo hijo consiste simplemente en añadir otra sublista.

```python
# Árbol n-ario representado directamente como listas anidadas
arbol_listas = [
    "Libro",
    ["Cap. 1", ["1.1"], ["1.2"]],
    ["Cap. 2", ["2.1"], ["2.2"], ["2.3"]],
    ["Cap. 3"]
]

def preorden_listas(arbol):
    """Recorre en preorden una estructura recursiva de listas anidadas."""
    if not arbol:
        return []
    resultado = [arbol]
    for subarbol in arbol[1:]:
        resultado.extend(preorden_listas(subarbol))
    return resultado

print("Raíz:", arbol_listas)
print("Segundo subárbol (Cap. 2):", arbol_listas)
print("Preorden desde listas:", preorden_listas(arbol_listas))
```



### Comparativa de Diseño

| Criterio | Lista dinámica de hijos (`children: list`) | Hijo–Hermano (`first_child` / `next_sibling`) | Lista de listas (`list`) |
| :--- | :--- | :--- | :--- |
| **Memoria por nodo** | Variable (una lista dinámica por nodo). | **Fija** (exactamente 2 referencias por nodo). | Sin objetos de clase; listas anidadas. |
| **Acceso al $k$-ésimo hijo** | Directo por índice (`children[k]`) en $O(1)$. | Secuencial recorriendo `next_sibling` hasta $k$. | Directo por índice (`arbol[k + 1]`). |
| **Facilidad de recorrido** | Iteración directa sobre `children`. | Recursión dual directa sobre hijo y hermano. | Recursión sobre rebanadas `arbol[1:]`. |
| **Uso recomendado** | Implementación general orientada a objetos en Python. | Cuando se requiere tamaño de nodo uniforme o equivalencia con árbol binario. | Prototipos rápidos o datos jerárquicos serializables. |

🧩 Si quieres seguir explorando las aplicaciones prácticas de estos árboles generales, podemos construir en Python un **árbol de análisis sintáctico / expresión** para evaluar fórmulas matemáticas paso a paso, o pasar a las **estructuras no lineales con ciclos (grafos)**.


