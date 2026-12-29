---
id: arbol-avl
title: "Arbol AVL"
sidebar_label: "📄 Árbol AVL"
description: "Árboles AVL autobalanceados"
hide_title: true
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **Árbol AVL**

Un **árbol AVL**  es un árbol binario de búsqueda que «se cuida solo» para no quedar inclinado hacia un lado,  cada vez que agregas o quitas un dato, revisa si una rama creció demasiado respecto a la otra y, si hace falta, gira sus nodos para recuperar el equilibrio. 

Funciona como una balanza inteligente que se reajusta sola cada vez que agregas o quitas un peso: si un lado de la balanza empieza a hundirse demasiado respecto al otro, el árbol realiza un pequeño giro local (llamado **rotación**) para volver a nivelarse sin desordenar los datos. De este modo, evita que el árbol se estire en una cadena lineal y garantiza que buscar información sea siempre rápido.

Desde una perspectiva técnica, un **árbol AVL** —inventado en 1962 por Adelson-Velskii y Landis— es el primer **árbol binario de búsqueda autobalanceado** conocido. Mantiene intacta la propiedad de ordenamiento de todo BST, pero añade una restricción estructural estricta: **para cualquier nodo del árbol, las alturas de sus subárboles izquierdo y derecho pueden diferir como máximo en $1$**.



### El Factor de Equilibrio y la Detección de Desbalances

Para detectar de inmediato cuándo un nodo pierde su equilibrio tras una inserción o eliminación, cada nodo almacena su **altura** (`height`), donde un nodo hoja tiene altura $0$ y un subárbol inexistente (`None`) se considera con altura $-1$.

La altura de cualquier nodo se calcula recursivamente a partir de sus hijos:

$$
h(\text{nodo}) = 1 + \max(h_{\text{izq}}, h_{\text{der}})
$$

* **$h(\text{nodo})$**: Altura actual del nodo evaluado.
* **$h_{\text{izq}}$ y $h_{\text{der}}$**: Alturas de sus subárboles izquierdo y derecho (o $-1$ si el enlace es `None`).

A partir de estas alturas se obtiene el **factor de equilibrio** (*height difference* o $FE$), que en un árbol AVL válido solo puede tomar los valores **$-1$, $0$ o $+1$**:

$$
FE(\text{nodo}) = h_{\text{izq}} - h_{\text{der}}
$$

* **$FE = 0$**: Ambos subárboles tienen exactamente la misma altura.
* **$FE = +1$ o $-1$**: El nodo está ligeramente inclinado a la izquierda ($+1$) o a la derecha ($-1$), pero sigue balanceado.
* **$FE = +2$ o $-2$**: El nodo está **desbalanceado** (inclinado a la izquierda con $+2$ o a la derecha con $-2$) y requiere una rotación inmediata. *(Nota: algunos textos en español invierten la resta como $h_{\text{der}} - h_{\text{izq}}$, lo que simplemente invierte los signos de $+2$ y $-2$).*

Al retornar de las llamadas recursivas de inserción o eliminación, el árbol recalcula la altura de cada ancestro y verifica su $FE$, corrigiendo el primer nodo desbalanceado que encuentra en el camino de regreso hacia la raíz.

### Rebalanceo y rendimiento garantizado

Cuando una operación de inserción o eliminación provoca que un nodo pierda su equilibrio, el árbol repara su estructura mediante rotaciones, que constituyen el único método para rebalancear un árbol AVL. Estas rotaciones se presentan en cuatro variaciones (dos simples y dos dobles, según la dirección del desbalance) y consisten en reasignar una cantidad fija de enlaces entre nodos en tiempo constante $O(1)$.
* **Búsqueda y recorridos sin cambios:** Como el árbol AVL sigue siendo un árbol binario de búsqueda válido tras cada ajuste, sus algoritmos de búsqueda y recorrido no requieren ninguna modificación.

* **Complejidad garantizada:** Una inserción nunca exige más de una rotación, mientras que una eliminación puede requerir múltiples rotaciones, aunque nunca más de $\log(N)$ en el peor caso. Gracias a este control estricto de la altura, las operaciones fundamentales de búsqueda, inserción y eliminación garantizan un tiempo de ejecución de $O(\log N)$.

### Las Cuatro Rotaciones del Árbol AVL

Las **rotaciones** son el único mecanismo utilizado para rebalancear un árbol AVL. Una rotación reorganiza localmente los enlaces entre dos o tres nodos —"subiendo" un hijo hacia la posición de raíz del subárbol y "bajando" al nodo padre— mientras preserva estrictamente el orden del BST (el recorrido inorden no cambia).

Existen **cuatro escenarios posibles de desequilibrio**, divididos en dos rotaciones simples y dos rotaciones dobles:

1. **Caso Izquierda-Izquierda (*Left-Left*) $\rightarrow$ Rotación Simple a la Derecha (`rotate_right`):**
   Ocurre cuando un nodo tiene $FE = +2$ y su hijo izquierdo está inclinado a la izquierda o equilibrado ($FE_{\text{izq}} \ge 0$). Se corrige rotando el nodo problema hacia la derecha para que su hijo izquierdo suba como nueva raíz del subárbol.

2. **Caso Derecha-Derecha (*Right-Right*) $\rightarrow$ Rotación Simple a la Izquierda (`rotate_left`):**
   Es el caso espejo: el nodo tiene $FE = -2$ y su hijo derecho está inclinado a la derecha o equilibrado ($FE_{\text{der}} \le 0$). Se corrige rotando el nodo hacia la izquierda para que su hijo derecho asuma como nueva raíz.

3. **Caso Izquierda-Derecha (*Left-Right*) $\rightarrow$ Rotación Doble Izquierda-Derecha (`rotate_left_right`):**
   Ocurre cuando el nodo tiene $FE = +2$, pero su hijo izquierdo está inclinado hacia la derecha ($FE_{\text{izq}} < 0$). Una rotación simple no basta; se resuelve en **dos pasos**: primero se rota a la izquierda el hijo izquierdo (convirtiendo el subárbol en un caso Izquierda-Izquierda) y luego se rota a la derecha el nodo original.

4. **Caso Derecha-Izquierda (*Right-Left*) $\rightarrow$ Rotación Doble Derecha-Izquierda (`rotate_right_left`):**
   Es el caso espejo del anterior: el nodo tiene $FE = -2$, pero su hijo derecho está inclinado hacia la izquierda ($FE_{\text{der}} > 0$). Se resuelve rotando primero a la derecha el hijo derecho y luego a la izquierda el nodo original.

📊 **Visualización gráfica (`avl_rotaciones_estructura.png`):** En tu panel de Studio se ha generado el diagrama con los cuatro escenarios sobre los nodos `10`, `30` y `50`, mostrando el factor de equilibrio antes y después de cada rotación hasta alcanzar el árbol balanceado con `30` en la raíz.



### Ejemplo 
**Nodo AVL, Rotaciones e Inserción**

El siguiente código implementa la estructura de un nodo AVL con cálculo de altura y factor de equilibrio, las funciones de resolución y rotación (incluida la rotación doble optimizada), y el método de inserción autobalanceada:

```python
class AVLNode:
    """Nodo de un árbol AVL que mantiene su altura para detectar desbalances."""
    def __init__(self, val):
        self.value = val
        self.left = None
        self.right = None
        self.height = 0

    def height_difference(self):
        """Factor de equilibrio: altura_izq - altura_der."""
        left_h = self.left.height if self.left else -1
        right_h = self.right.height if self.right else -1
        return left_h - right_h

    def compute_height(self):
        """Recalcula la altura del nodo a partir de sus hijos en O(1)."""
        left_h = self.left.height if self.left else -1
        right_h = self.right.height if self.right else -1
        self.height = 1 + max(left_h, right_h)

def rotate_right(node):
    """Rotación simple a la derecha (caso Izquierda-Izquierda): O(1)."""
    new_root = node.left
    node.left = new_root.right
    new_root.right = node
    node.compute_height()
    new_root.compute_height()
    return new_root

def rotate_left(node):
    """Rotación simple a la izquierda (caso Derecha-Derecha): O(1)."""
    new_root = node.right
    node.right = new_root.left
    new_root.left = node
    node.compute_height()
    new_root.compute_height()
    return new_root

def rotate_left_right(node):
    """Rotación doble Izquierda-Derecha optimizada: O(1)."""
    child = node.left
    new_root = child.right
    grand1 = new_root.left
    grand2 = new_root.right

    child.right = grand1
    node.left = grand2
    new_root.left = child
    new_root.right = node

    child.compute_height()
    node.compute_height()
    return new_root

def rotate_right_left(node):
    """Rotación doble Derecha-Izquierda optimizada: O(1)."""
    child = node.right
    new_root = child.left
    grand1 = new_root.left
    grand2 = new_root.right

    node.right = grand1
    child.left = grand2
    new_root.left = node
    new_root.right = child

    child.compute_height()
    node.compute_height()
    return new_root

def resolve_left_leaning(node):
    """Corrige desequilibrio hacia la izquierda (FE == +2)."""
    if node.height_difference() == 2:
        if node.left.height_difference() >= 0:
            node = rotate_right(node)
        else:
            node = rotate_left_right(node)
    return node

def resolve_right_leaning(node):
    """Corrige desequilibrio hacia la derecha (FE == -2)."""
    if node.height_difference() == -2:
        if node.right.height_difference() <= 0:
            node = rotate_left(node)
        else:
            node = rotate_right_left(node)
    return node

class AVLTree:
    """Árbol Binario de Búsqueda Autobalanceado (AVL)."""
    def __init__(self):
        self.root = None

    def insert(self, val):
        self.root = self._insert(self.root, val)

    def _insert(self, node, val):
        if node is None:
            return AVLNode(val)
        if val <= node.value:
            node.left = self._insert(node.left, val)
            node = resolve_left_leaning(node)
        else:
            node.right = self._insert(node.right, val)
            node = resolve_right_leaning(node)
        node.compute_height()
        return node

# Ejemplo: insertar en orden ascendente (peor caso para un BST normal)
avl = AVLTree()
for v in:
    avl.insert(v)

print(f"Raíz balanceada: {avl.root.value} | Altura: {avl.root.height} | FE: {avl.root.height_difference()}")
```



### Análisis de Complejidad Algorítmica

* **Costo de cada rotación:** Tanto `compute_height()` como cualquiera de las cuatro funciones de rotación ejecutan un número fijo de reasignaciones de punteros sin ciclos ni llamadas recursivas, por lo que operan en tiempo constante **$O(1)$**.
* **Inserción vs. Eliminación:** Al insertar un valor en un árbol AVL, **nunca se requiere más de una rotación** (contando las rotaciones compuestas `rotate_left_right` y `rotate_right_left` como una sola operación de rebalanceo). Al eliminar un valor, en cambio, es posible que el desbalance se propague hacia arriba y exija múltiples rotaciones, aunque en el peor caso nunca superará **$O(\log N)$** rotaciones.
* **Garantía de rendimiento:** Al mantener la altura acotada logarítmicamente respecto al número de nodos $N$, las operaciones de **búsqueda**, **inserción** y **eliminación** tienen una complejidad garantizada de **$O(\log N)$** incluso en el peor caso. Además, las funciones de búsqueda y recorrido no requieren ninguna modificación respecto a un BST estándar.

🔄 ¿Te gustaría que veamos el algoritmo completo de **eliminación en árboles AVL** (incluyendo un ejemplo donde una sola eliminación desencadena múltiples rotaciones hacia la raíz) o prefieres compararlos con los **árboles Rojo-Negro**?


## **Eliminación en AVL**

En términos sencillos, eliminar un dato en un árbol AVL es como retirar un bloque de una torre equilibrada: primero quitas el bloque manteniendo el orden del juego y, a medida que subes revisando los pisos superiores hasta llegar a la cima, enderezas con un giro cualquier nivel que haya quedado inclinado hacia el lado contrario.

Desde una perspectiva técnica, la eliminación en un árbol AVL reutiliza la lógica recursiva de un BST estándar, pero incorpora **cuatro puntos de intervención** en los métodos `_remove_min()` y `_remove()` para rebalancear el árbol y recalcular las alturas mientras la recursión retrocede hacia la raíz.



### Lógica de Rebalanceo

A diferencia de la inserción —donde agregar un nodo a un subárbol solo puede inclinar al padre hacia ese mismo lado—, **eliminar** un nodo de un subárbol reduce su altura, por lo que el nodo padre puede quedar inclinado hacia el **lado opuesto**:

1. **Eliminación en el subárbol izquierdo (`val < node.value` o en `_remove_min`):** Al acortarse el lado izquierdo, el nodo actual puede quedar inclinado hacia la derecha, por lo que se invoca `resolve_right_leaning(node)`.
2. **Eliminación en el subárbol derecho (`val > node.value`):** Al acortarse el lado derecho, el nodo actual puede quedar inclinado hacia la izquierda, por lo que se invoca `resolve_left_leaning(node)`.
3. **Eliminación de un nodo con dos hijos (`val == node.value`):**
   * Si el nodo tiene cero o un hijo, se retorna directamente el hijo existente (o `None` si es hoja).
   * Si tiene **dos hijos**, se localiza el sucesor inorden —el nodo con el valor mínimo en su subárbol derecho— descendiendo por la izquierda (`while node.left`).
   * Luego se extrae ese mínimo del subárbol derecho original mediante `_remove_min(original.right)`, se le asigna `original.left` como su nuevo subárbol izquierdo y, como el subárbol derecho pudo haberse acortado, se aplica `resolve_left_leaning(node)`.
4. **Actualización de altura:** Después de evaluar el rebalanceo, se ejecuta `node.compute_height()` para actualizar la altura del nodo antes de retornarlo al nivel superior de la recursión.



### Implementación en Python

Integrando los métodos de eliminación sobre la clase `AVLTree` (junto con `AVLNode`, `resolve_left_leaning` y `resolve_right_leaning` vistos previamente), la implementación completa queda así:

```python
class AVLTree:
    # ... (constructor, _insert y funciones de rotación previos)

    def remove(self, val):
        """Elimina val del árbol manteniendo la propiedad AVL: O(log N)."""
        self.root = self._remove(self.root, val)

    def _remove_min(self, node):
        """Elimina el valor mínimo en el subárbol de node y rebalancea."""
        if node.left is None:
            return node.right

        # Se elimina del subárbol izquierdo -> podría inclinarse a la derecha
        node.left = self._remove_min(node.left)
        node = resolve_right_leaning(node)
        node.compute_height()
        return node

    def _remove(self, node, val):
        """Elimina val recursivamente y repara desbalances al retornar."""
        if node is None:
            return None

        if val < node.value:
            # Eliminación en izquierda -> posible inclinación a la derecha
            node.left = self._remove(node.left, val)
            node = resolve_right_leaning(node)
        elif val > node.value:
            # Eliminación en derecha -> posible inclinación a la izquierda
            node.right = self._remove(node.right, val)
            node = resolve_left_leaning(node)
        else:
            # Caso 1 y 2: cero o un único hijo
            if node.left is None:
                return node.right
            if node.right is None:
                return node.left

            # Caso 3: dos hijos -> reemplazar por el mínimo del subárbol derecho
            original = node
            node = node.right
            while node.left:
                node = node.left

            node.right = self._remove_min(original.right)
            node.left = original.left
            # El subárbol derecho pudo acortarse -> posible inclinación izquierda
            node = resolve_left_leaning(node)

        node.compute_height()
        return node
```

#### Ejemplo de uso paso a paso

```python
# Construcción de un árbol AVL y prueba de eliminación
avl = AVLTree()
for v in:
    avl.insert(v)

# Eliminar 30 (nodo con dos hijos) y luego 10 (desencadena rebalanceo)
avl.remove(30)
avl.remove(10)

print(f"Nueva raíz: {avl.root.value} | Altura: {avl.root.height} | FE: {avl.root.height_difference()}")
```



### Análisis de Complejidad 
**y Diferencia frente a la Inserción**

* **Costo de mantenimiento local:** Tanto `compute_height()` como las funciones de rotación realizan una cantidad fija de reasignaciones de punteros sin ciclos ni recursión, ejecutándose en tiempo constante $O(1)$.
* **Propagación de rotaciones:** Mientras que en una inserción nunca se necesita más de **una rotación** (contando las rotaciones dobles `rotate_left_right` y `rotate_right_left` como una sola operación), al **eliminar** un nodo es posible que el cambio de altura se propague hacia arriba y requiera **múltiples rotaciones** a lo largo del camino de regreso a la raíz.
* **Cota asintótica garantizada:** Incluso en el peor caso, la cantidad de rotaciones al eliminar nunca excede $\log(N)$, por lo que el tiempo de ejecución de `remove()` —al igual que `insert()` y la búsqueda— se mantiene garantizado en **$O(\log N)$**.

🔄 Si quieres poner a prueba esta propagación, podemos ver el caso práctico donde eliminar un solo nodo en un árbol AVL de 12 nodos provoca **dos rotaciones consecutivas** hasta la raíz, o comparar esta estrategia con la de los **árboles Rojo-Negro**.


## **Otros árboles balanceados**

En términos sencillos, un **árbol balanceado** es cualquier estructura jerárquica que evita que sus ramas crezcan demasiado de un solo lado, garantizando que el camino desde la raíz hasta las hojas sea siempre corto. Así como un árbol AVL mantiene el equilibrio midiendo la altura exacta de cada rama, existen otras variantes diseñadas para optimizar distintas tareas, como acelerar escrituras frecuentes, leer bloques desde disco o dividir el espacio geométrico.

Desde una perspectiva técnica, los árboles binarios de búsqueda (BST) perfectamente balanceados mantienen la misma cantidad de nodos en su subárbol izquierdo y derecho, donde cada nivel de profundidad $d$ contiene $2^d$ nodos y la altura del árbol crece de forma logarítmica como $\log_2 n$ (siendo $n$ el número total de nodos), lo que acota el peor caso de las operaciones a $O(\log_2 n)$:

$$
N_{\text{nivel}}(d) = 2^d \qquad h \approx \log_2 n
$$

* **$d$**: Profundidad del nivel dentro del árbol (comenzando en $d = 0$ en la raíz).
* **$n$**: Número total de nodos almacenados en el árbol.
* **$h$**: Altura máxima del árbol, que determina el límite de comparaciones necesarias en una búsqueda.

Además de los **árboles AVL** —que garantizan que la diferencia de altura entre subárboles de cualquier nodo sea $-1$, $0$ o $1$—, las fuentes del cuaderno identifican otras familias de árboles balanceados y estructuras derivadas según su propósito:



### Variantes de árboles balanceados

* **Árboles Rojo-Negro (*Red-Black Trees*):** Representan una alternativa más eficiente que los árboles AVL para mantener el equilibrio de un árbol binario de búsqueda, aunque su implementación resulta más compleja que la de un AVL.

* **Árboles B y Árboles B+ (*B-trees* y *B+ trees*):** Son estructuras recursivas derivadas de los conceptos de árboles binarios, diseñadas específicamente para gestionar grandes volúmenes de datos en **bases de datos y sistemas de archivos**.



### Árboles con Propiedades de Forma o Equilibrio Especializado

* **Treaps (Árbol + Montículo):** Un *treap* es un árbol binario donde cada nodo almacena simultáneamente una **etiqueta** y una **prioridad**. Sus etiquetas cumplen la propiedad de ordenamiento de un BST (menores a la izquierda, mayores a la derecha), mientras que sus prioridades cumplen la propiedad de un *max-heap* (el padre siempre tiene mayor prioridad que sus hijos). A diferencia de un montículo estricto, un *treap* no impone una restricción rígida de forma completa.

* **Árboles de Segmentos (*Segment Trees*):** Dividen recursivamente un arreglo por la mitad —el hijo izquierdo cubre la primera mitad y el derecho la segunda— hasta llegar a segmentos de un solo elemento. Esta división equilibrada permite responder consultas sobre rangos del arreglo (como máximos o sumas en un intervalo) de forma rápida.

* **Montículos Binarios (*Heaps*):** Son árboles binarios **completos** donde todos los niveles están totalmente llenos excepto posiblemente el último, el cual se completa estrictamente de izquierda a derecha. Esta forma compacta mantiene el árbol balanceado y permite implementarlo directamente sobre un arreglo.



### Árboles Balanceados para Datos Espaciales y Multidimensionales

Las fuentes también señalan variantes derivadas de árboles binarios orientadas a indexar coordenadas y regiones en el espacio:
* **Árboles R y $R^*$ (*R-trees* y *$R^*$ trees*):** Utilizados para el procesamiento de información espacial.
* **Árboles $k$-d, *Quadtrees* y *Octrees*:** Empleados como estructuras de partición del espacio.



### Alcance de las fuentes actuales

Las fuentes de tu cuaderno únicamente mencionan los nombres y áreas de aplicación de los **árboles Rojo-Negro**, **árboles B / B+** y los árboles espaciales (**R, $k$-d, Quadtrees, Octrees**), sin detallar sus algoritmos internos de balanceo, ni cubren otras variantes clásicas como los *Splay Trees* o los árboles *2-3*.

🔍 ¿Te gustaría que realice una **búsqueda en la web** sobre fuentes académicas fiables para ampliar esta sección con las reglas internas de los **árboles B / B+**, **Splay Trees** o **árboles 2-3**?