---
id: lista
title: "Lista"
sidebar_label: "📄 Listas"
description: "Lista en estructura de datos"
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **¿Qué es una lista?**

En la vida cotidiana usamos listas todo el tiempo: una lista de compras, una receta de cocina con pasos numerados o el índice de un libro. En programación, una **lista** cumple exactamente el mismo propósito: es una **colección lineal y ordenada de elementos** donde la posición importa. Si desordenas los pasos de una receta o las letras de una palabra, el contenido pierde sentido.

La gran ventaja de una lista es su flexibilidad: te permite **insertar, eliminar, consultar o reemplazar** elementos en cualquier punto (al principio, en medio o al final), y su tamaño puede crecer o disminuir dinámicamente mientras el programa se ejecuta.


Desde el punto de vista de las ciencias de la computación, una lista es un **Tipo de Dato Abstracto (TDA)** lineal y dinámico. Aunque los elementos de una lista son siempre *lógicamente contiguos* (uno va detrás del otro), **no necesitan ser físicamente contiguos en la memoria RAM**.

Existen dos enfoques principales para implementar una lista en memoria:

1. **Basada en Arreglos (ej. `list` en Python, `ArrayList` en Java):** Utiliza un bloque de memoria contigua. El acceso a cualquier posición por su índice es inmediato ($O(1)$), pero insertar o eliminar elementos al principio o en medio es costoso porque obliga a desplazar físicamente el resto de los elementos.


2. **Basada en Estructuras Enlazadas (`LinkedList`):** Desacopla el orden lógico del orden físico usando **nodos** dispersos en la memoria no contigua (*object heap*).



#### Variantes de Listas Enlazadas (Estructura de Datos Dinámicas Lineales)

* **Lista simplemente enlazada:** Cada nodo almacena un dato y una única referencia (*enlace*) al siguiente nodo. El último nodo apunta a `null` (o `None` en Python) para indicar el final de la secuencia.

* **Lista doblemente enlazada:** Cada nodo contiene el dato y *dos* referencias: una al nodo anterior (predecesor) y otra al siguiente (sucesor). Esto permite recorrer la lista en ambas direcciones (de inicio a fin y viceversa) y facilita las inserciones y borrados frecuentes.

* **Lista circular (sencilla o doble):** El último nodo no apunta a `null`, sino que vuelve a apuntar al primer nodo, formando un anillo continuo o lista sin fin. En estas estructuras no existe ningún enlace vacío, por lo que hay que tener cuidado al recorrerlas para evitar bucles infinitos.

* **Listas de acceso restringido:** Son especializaciones de las listas donde solo se permite operar en los extremos, como las **Pilas** (LIFO: *Last In, First Out*, donde se entra y sale por el mismo extremo llamado *tope*) y las **Colas** (FIFO: *First In, First Out*, donde se entra por un extremo y se sale por el opuesto).




### Estructura Interna de un Nodo

La unidad básica de construcción de cualquier lista enlazada es el **nodo**. A nivel de memoria y programación orientada a objetos, un nodo es un objeto compuesto por dos tipos de campos:

1. **Campo de información (`info` / `dato`):** Almacena el valor útil (números, texto, objetos complejos, registros de clientes, etc.).


2. **Campo(s) de referencia (`enlace` / `siguiente` / `anterior`):** Almacena la dirección de memoria (o referencia al objeto) del nodo adyacente.



### Operaciones Fundamentales

Las operaciones que definen el comportamiento de una lista se pueden clasificar en tres categorías:

* **Basadas en índices:** Permiten acceder, insertar, reemplazar o eliminar elementos especificando su posición numérica $i$ (ej. `a_list.insert(i, item)`, `a_list.pop(i)`).

* **Basadas en contenido:** Buscan, agregan o eliminan elementos por su valor (ej. `a_list.remove(item)`, `a_list.index(item)`).

* **Basadas en posición (Iteradores):** Utilizan un objeto *iterador* (`ListIterator`) que actúa como un cursor para navegar paso a paso hacia adelante, hacia atrás, o modificar elementos en la posición actual.



### Usos y Aplicaciones

Las listas son probablemente la colección más utilizada en la informática. Sus aplicaciones reales incluyen:

* **Gestión de memoria dinámica (*Heap-Storage Management*):** Las máquinas virtuales (como la PVM de Python) utilizan listas enlazadas para rastrear los segmentos de memoria libres y asignarlos a nuevos objetos cuando un programa lo requiere.

* **Organización de archivos en disco:** Un archivo se gestiona como una lista de bloques de datos distribuidos en el disco duro.

* **Implementación de otras estructuras de datos:** Las listas sirven como base para construir pilas, colas, árboles y grafos (por ejemplo, mediante **listas de adyacencia** para representar conexiones en redes y mapas).

* **Aplicaciones interactivas:** Los **procesadores de texto** suelen emplear listas doblemente enlazadas para gestionar líneas de texto, permitiendo insertar o borrar párrafos sin mover todo el documento en memoria. También sustentan funciones de *deshacer/rehacer* (*undo/redo*) y el historial de navegación web.


### Ejemplo en Python

El siguiente código implementa una **Lista Simplemente Enlazada** desde cero (usando el patrón nodo-referencia) y genera un diagrama esquemático en fondo blanco usando `matplotlib` que muestra las tres variantes principales: lista simple, doble y circular.

<details>
<summary>🖥️ Lista Simplemente Enlazada</summary>

```python showLineNumbers
import matplotlib.pyplot as plt
import matplotlib.patches as patches

# 1. Implementación de una Lista Simplemente Enlazada en Python
class Nodo:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente

class ListaEnlazada:
    def __init__(self):
        self.cabeza = None  # Referencia al primer nodo

    def insertar_inicio(self, dato):
        nuevo_nodo = Nodo(dato, self.cabeza)
        self.cabeza = nuevo_nodo

    def obtener_elementos(self):
        elementos = []
        actual = self.cabeza
        while actual is not None:
            elementos.append(actual.dato)
            actual = actual.siguiente
        return elementos

# Creamos y poblamos la lista
mi_lista = ListaEnlazada()
for valor in [40, 30, 20, 10]:
    mi_lista.insertar_inicio(valor)

datos = mi_lista.obtener_elementos()  # [10, 20, 30, 40]

# 2. Visualización gráfica de los 3 tipos de listas enlazadas
fig, axes = plt.subplots(3, 1, figsize=(10, 7), facecolor='white')
fig.suptitle('Arquitectura de Listas Enlazadas en Memoria', fontsize=14, fontweight='bold')

for ax in axes:
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 2)
    ax.axis('off')

x_pos = [1.0, 3.2, 5.4, 7.6]
w, h = 1.4, 0.8

# --- A. Lista Simplemente Enlazada ---
axes[0].set_title('1. Lista Simplemente Enlazada (Un solo enlace, termina en None)', loc='left', fontsize=11)
for i, val in enumerate(datos):
    x = x_pos[i]
    # Caja de dato y caja de enlace
    axes[0].add_patch(patches.Rectangle((x, 0.5), w*0.6, h, edgecolor='#2c3e50', facecolor='#d6eaf8', lw=1.5))
    axes[0].add_patch(patches.Rectangle((x + w*0.6, 0.5), w*0.4, h, edgecolor='#2c3e50', facecolor='#85c1e9', lw=1.5))
    axes[0].text(x + w*0.3, 0.9, str(val), ha='center', va='center', fontweight='bold')
    if i < len(datos) - 1:
        axes[0].annotate('', xy=(x_pos[i+1], 0.9), xytext=(x + w, 0.9),
                         arrowprops=dict(arrowstyle='->', lw=1.5, color='#2c3e50'))
    else:
        axes[0].text(x + w*0.8, 0.9, 'Ø', ha='center', va='center', fontsize=12, fontweight='bold', color='#1b4f72')
axes[0].text(0.3, 0.9, 'cabeza', ha='center', va='center', fontsize=9, fontweight='bold')
axes[0].annotate('', xy=(x_pos[0], 0.9), xytext=(0.6, 0.9), arrowprops=dict(arrowstyle='->', lw=1.5))

# --- B. Lista Doblemente Enlazada ---
axes[1].set_title('2. Lista Doblemente Enlazada (Enlaces anterior y siguiente)', loc='left', fontsize=11)
for i, val in enumerate(datos):
    x = x_pos[i]
    axes[1].add_patch(patches.Rectangle((x, 0.5), w*0.25, h, edgecolor='#1e8449', facecolor='#a9dfbf', lw=1.5))
    axes[1].add_patch(patches.Rectangle((x + w*0.25, 0.5), w*0.5, h, edgecolor='#1e8449', facecolor='#d4efdf', lw=1.5))
    axes[1].add_patch(patches.Rectangle((x + w*0.75, 0.5), w*0.25, h, edgecolor='#1e8449', facecolor='#a9dfbf', lw=1.5))
    axes[1].text(x + w*0.5, 0.9, str(val), ha='center', va='center', fontweight='bold')
    if i < len(datos) - 1:
        # Flecha siguiente
        axes[1].annotate('', xy=(x_pos[i+1], 1.05), xytext=(x + w, 1.05),
                         arrowprops=dict(arrowstyle='->', lw=1.5, color='#1e8449'))
        # Flecha anterior
        axes[1].annotate('', xy=(x + w, 0.75), xytext=(x_pos[i+1], 0.75),
                         arrowprops=dict(arrowstyle='->', lw=1.5, color='#145a32'))
    if i == 0:
        axes[1].text(x + w*0.125, 0.9, 'Ø', ha='center', va='center', fontsize=10, fontweight='bold')
    if i == len(datos) - 1:
        axes[1].text(x + w*0.875, 0.9, 'Ø', ha='center', va='center', fontsize=10, fontweight='bold')

# --- C. Lista Circular ---
axes[2].set_title('3. Lista Circular (El último nodo apunta de regreso al primero)', loc='left', fontsize=11)
for i, val in enumerate(datos):
    x = x_pos[i]
    axes[2].add_patch(patches.Rectangle((x, 0.6), w*0.6, h, edgecolor='#9a7d0a', facecolor='#fcf3cf', lw=1.5))
    axes[2].add_patch(patches.Rectangle((x + w*0.6, 0.6), w*0.4, h, edgecolor='#9a7d0a', facecolor='#f9e79f', lw=1.5))
    axes[2].text(x + w*0.3, 1.0, str(val), ha='center', va='center', fontweight='bold')
    if i < len(datos) - 1:
        axes[2].annotate('', xy=(x_pos[i+1], 1.0), xytext=(x + w, 1.0),
                         arrowprops=dict(arrowstyle='->', lw=1.5, color='#9a7d0a'))
# Flecha de retorno circular
axes[2].annotate('', xy=(x_pos[0] + w*0.3, 0.6), xytext=(x_pos[-1] + w*0.8, 0.6),
                 arrowprops=dict(arrowstyle='->', lw=1.8, color='#9a7d0a',
                                 connectionstyle="bar,fraction=-0.12"))

plt.tight_layout()
plt.show()
```
</details>

![](img/lista_estructura_datos.png)


### Insertar elementos

**Insertar un elemento en una lista** depende de cómo esté construida por dentro: si es como una **fila de casilleros contiguos** (una lista basada en arreglo, como el tipo `list` de Python), meter un dato en medio obliga a empujar a todos los que están detrás para abrirle espacio; en cambio, si es como una **cadena de vagones enganchados** (una lista enlazada), basta con desenganchar un eslabón y volver a conectarlo sin mover los demás vagones de su sitio.

Desde una perspectiva técnica, la forma de insertar elementos y su eficiencia dependen de si la estructura de tipo lista se implementa sobre un **bloque de memoria contigua** (*ArrayList* / `list` en Python) o mediante **nodos enlazados dinámicamente** (*LinkedList*).



#### Inserción en una Lista basada en Arreglo (`list` de Python / `ArrayList`)

En una lista implementada sobre un arreglo, los elementos se almacenan en posiciones consecutivas indexadas de `0` a `n - 1`. Existen dos operaciones principales de inserción:

* **Al final lógico (`append` / `add`):** Añade el nuevo elemento inmediatamente después de la cola de la lista. Requiere **tiempo y memoria constantes $O(1)$**, salvo cuando el arreglo físico está lleno y debe redimensionarse copiando los elementos a un bloque más grande.
* **En una posición específica (`insert(i, item)`):** Inserta el elemento en el índice `i`, desplazando los elementos existentes una posición hacia la derecha. El proceso sigue cuatro pasos estrictos:
  1. Redimensionar el arreglo si la capacidad física está llena.
  2. Desplazar los elementos desde el **final lógico hacia atrás hasta el índice objetivo `i`** (`range(len(self), i, -1)`), copiando cada elemento a la celda siguiente para abrir un hueco sin sobrescribir datos.
  3. Asignar el nuevo elemento en `items[i]`.
  4. Incrementar el tamaño lógico en `1`.

> **Por qué importa el orden del desplazamiento:** Si comenzaras a copiar desde el índice objetivo hacia adelante, sobrescribirías y perderías los datos existentes. En la `list` integrada de Python, aunque el lenguaje gestiona el crecimiento automáticamente, insertar al inicio o en medio sigue teniendo una complejidad de peor caso **$O(N)$** (por ejemplo, en pruebas empíricas con $N = 1{.}048{.}576$ elementos, añadir al final con `append` toma **$0{,}004\text{ ms}$**, mientras que insertar al inicio toma **$45{,}45\text{ ms}$**).

#### Ejemplo en Python: Lista de Python e implementación interna de `insert`


<details>
<summary>🖥️ Inserción en lista</summary>

```python showLineNumbers
# 1. Uso directo con el tipo integrado list de Python
lista = ["D1", "D2", "D3", "D4"]
lista.append("D5")       # Inserta al final lógico: O(1) amortizado
lista.insert(1, "X")     # Inserta en índice 1 desplazando ["D2".."D5"]: O(n)
print("list de Python:", lista)  # ['D1', 'X', 'D2', 'D3', 'D4', 'D5']

# 2. Simulación explícita de la mecánica interna (ArrayList)
class ListaArreglo:
    def __init__(self, capacidad=8):
        self._items = [None] * capacidad
        self._size = 0

    def __len__(self):
        return self._size

    def insert(self, i, item):
        """Inserta item en la posición i desplazando de derecha a izquierda: O(n)."""
        if self._size == len(self._items):
            # Redimensionamiento si la capacidad está llena
            self._items.extend([None] * len(self._items))
        if i < 0:
            i = 0
        elif i > self._size:
            i = self._size

        # Desplazamiento desde el final lógico hacia i para no perder datos
        for j in range(self._size, i, -1):
            self._items[j] = self._items[j - 1]

        self._items[i] = item
        self._size += 1

    def __str__(self):
        return str(self._items[:self._size])

mi_lista = ListaArreglo()
for idx, val in enumerate(["D1", "D2", "D3", "D4"]):
    mi_lista.insert(idx, val)

mi_lista.insert(1, "D5")
print("ListaArreglo tras insert(1, 'D5'):", mi_lista)  # ['D1', 'D5', 'D2', 'D3', 'D4']
```
</details>
<center>
<figure>
![](img/lista_insercion_1.png)
</figure>
</center>

#### Inserción en una Lista Enlazada (*LinkedList*)

En una **lista enlazada**, los datos residen en objetos independientes llamados **nodos**, donde cada nodo guarda su valor y una referencia (`next`) al nodo siguiente (terminando en `None`). Aquí no hay desplazamientos en memoria; insertar consiste en crear un nuevo nodo y reasignar enlaces en tres escenarios:

* **Al inicio (`head`):** Se crea el nuevo nodo apuntando al primer nodo actual y luego se actualiza `head` para que apunte al nuevo nodo (`head = Node(item, head)`). El orden de estas dos asignaciones es crítico: si se actualizara `head` primero, se perdería la referencia al resto de la lista. Esta operación se ejecuta en **tiempo y memoria constantes $O(1)$**.
* **Después de un nodo ya localizado `p`:** Se crea el nuevo nodo `q`, se apunta `q.next = p.next` y luego `p.next = q`. Si primero se debe buscar la posición `i` desde `head`, localizar el nodo previo en `i - 1` toma tiempo lineal **$O(n)$**, mientras que el reenganche del nodo cuesta **$O(1)$**.
* **Al final (`tail`):** Si solo se mantiene la referencia `head`, es necesario recorrer toda la lista hasta encontrar el nodo cuyo `next` es `None`, lo que toma tiempo lineal **$O(n)$**. Si la estructura mantiene además una referencia directa al último nodo (`last` / `tail`), añadir al final también se realiza en **tiempo constante $O(1)$**. En listas **doblemente enlazadas**, cada nodo actualiza tanto su enlace siguiente como su enlace anterior (`previous` y `next`).

<details>
<summary>🖥️ Inserción en Lista Simplemente Enlazada</summary>

```python showLineNumbers
class Nodo:
    """Nodo individual de una lista simplemente enlazada."""
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.next = siguiente

class ListaEnlazada:
    """Lista simplemente enlazada con punteros al inicio (head) y al final (tail)."""
    def __init__(self):
        self.head = None
        self.tail = None

    def insertar_inicio(self, dato):
        """Inserta al inicio en O(1) sin recorrer ni desplazar nodos."""
        nuevo = Nodo(dato, self.head)
        self.head = nuevo
        if self.tail is None:
            self.tail = nuevo

    def insertar_final(self, dato):
        """Inserta al final en O(1) gracias a la referencia tail."""
        nuevo = Nodo(dato)
        if self.head is None:
            self.head = self.tail = nuevo
        else:
            self.tail.next = nuevo
            self.tail = nuevo

    def insertar_en_posicion(self, i, dato):
        """Inserta en la posición i: O(n) para ubicar i-1, O(1) para reenlazar."""
        if i <= 0 or self.head is None:
            self.insertar_inicio(dato)
            return

        # Avanzar hasta el nodo en posición i - 1 (o hasta el último nodo)
        probe = self.head
        pasos = 0
        while probe.next is not None and pasos < i - 1:
            probe = probe.next
            pasos += 1

        # Reasignación de punteros en orden seguro: primero q.next, luego p.next
        nuevo = Nodo(dato, probe.next)
        probe.next = nuevo
        if nuevo.next is None:
            self.tail = nuevo

    def __str__(self):
        valores = []
        actual = self.head
        while actual is not None:
            valores.append(str(actual.dato))
            actual = actual.next
        return " -> ".join(valores) + " -> None"

le = ListaEnlazada()
le.insertar_final("D1")
le.insertar_final("D2")
le.insertar_inicio("D0")          # O(1)
le.insertar_en_posicion(2, "D5")  # Ubica D1 y reenlaza D5 antes de D2
print("ListaEnlazada:", le)       # D0 -> D1 -> D5 -> D2 -> None
```
</details>

<center>
<figure>
![](img/lista_insercion_2.png)
<figcaption>Insertar en medio requiere 3 desplazamientos en arreglo vs. 2 punteros en lista enlazada. Comparación mecánica y de complejidad temporal al insertar un nuevo elemento.</figcaption>
</figure>
</center>

#### Comparativa de Complejidad

En tu panel de Studio se ha generado el diagrama **`lista_insercion_estructura.png`**, que contrasta paso a paso el **desplazamiento de derecha a izquierda** en una lista basada en arreglo frente a la **reasignación de dos punteros** en una lista enlazada.

| Tipo de inserción | Lista basada en Arreglo (`list` / `ArrayList`) | Lista Enlazada (`LinkedList`) |
| :--- | :---: | :---: |
| **Al inicio** (`i = 0`) | **$O(n)$** (desplaza todos los elementos) | **$O(1)$** (reasigna `head`) |
| **En posición intermedia `i`** | **$O(n)$** (acceso $O(1)$, desplazamiento $O(n)$) | **$O(n)$** (búsqueda $O(n)$, reenlace $O(1)$) |
| **Al final** | **$O(1)$ amortizado** ($O(n)$ solo al redimensionar) | **$O(n)$** sin puntero `tail` / **$O(1)$** con `tail` |

🔄 Si quieres completar el ciclo de operaciones sobre listas, podemos revisar ahora cómo funciona el **borrado de elementos** en ambos enfoques o ver las ventajas de las **listas doblemente enlazadas y circulares**.


### Eliminar elementos

En términos sencillos, **borrar un elemento de una lista** funciona de manera opuesta según cómo esté construida la estructura por dentro: en una **lista basada en arreglo** (como el tipo `list` de Python), retirar un dato de en medio deja un hueco vacío, así que debes **empujar todos los elementos posteriores un lugar a la izquierda** para cerrar el espacio; en una **lista enlazada**, en cambio, nadie se mueve de su sitio: simplemente **desenganchas el nodo** haciendo que el nodo anterior apunte directamente al siguiente.

Desde una perspectiva técnica, la mecánica y la eficiencia del borrado dependen de si la lista utiliza un bloque contiguo de memoria o nodos dinámicos conectados por referencias.



### Borrado en una Lista basada en Arreglo 
**(`list` de Python / `ArrayList`)**

En una lista implementada sobre un arreglo, el método `pop(i)` elimina y retorna el elemento en la posición `i` (si `i` es `None`, toma por defecto `len(self) - 1`, es decir, el último elemento). El procedimiento sigue cuatro pasos:

1. **Validación de rango:** Si `i < 0` o `i >= len(self)`, se lanza una excepción `IndexError`.
2. **Respaldo del valor:** Se guarda el dato `item = self.items[i]` antes de sobrescribir su celda.
3. **Desplazamiento hacia la izquierda:** Se recorre desde `i` hasta `len(self) - 2` copiando cada elemento en la posición anterior (`self.items[j] = self.items[j + 1]`) para mantener la contigüidad sin dejar huecos.
4. **Actualización y redimensionamiento:** Se decrementa el tamaño lógico (`self.size -= 1`), se reduce la capacidad física del arreglo si el factor de carga cae por debajo de cierto umbral (operación lineal $O(n)$ cuando ocurre) y se retorna `item`.

* **Implicación de rendimiento:** Retirar el **último** elemento (`pop()`) no ejecuta desplazamientos y cuesta tiempo constante **$O(1)$**. En contraste, retirar el **primer** elemento (`pop(0)`) obliga a desplazar los $n - 1$ elementos restantes, creciendo de forma lineal **$O(n)$** conforme aumenta el tamaño de la lista.


<details>
<summary>🖥️ `list` integrada e implementación interna de `pop`</summary>

```python showLineNumbers
# 1. Uso directo con el tipo integrado list de Python
lista = ["D1", "D2", "D3", "D4"]
ultimo = lista.pop()     # Borra al final: O(1) -> retorna 'D4'
segundo = lista.pop(1)   # Borra en índice 1 y desplaza 'D3' a la izquierda: O(n)
print("list de Python tras pop:", lista)  # ['D1', 'D3']

# 2. Mecánica interna de pop(i) en una lista basada en arreglo
class ListaArreglo:
    def __init__(self, elementos=None):
        self._items = list(elementos) if elementos else []
        self._size = len(self._items)

    def __len__(self):
        return self._size

    def pop(self, i=None):
        """Elimina y retorna el elemento en la posición i: O(1) al final, O(n) en otro índice."""
        if i is None:
            i = self._size - 1
        if i < 0 or i >= self._size:
            raise IndexError("Índice de lista fuera de rango")

        item = self._items[i]
        # Desplazamiento hacia la izquierda para cerrar el hueco
        for j in range(i, self._size - 1):
            self._items[j] = self._items[j + 1]

        self._items[self._size - 1] = None  # Limpia la referencia sobrante
        self._size -= 1
        return item

    def __str__(self):
        return str(self._items[:self._size])

mi_lista = ListaArreglo(["D1", "D2", "D3", "D4"])
eliminado = mi_lista.pop(1)
print(f"Eliminado: {eliminado} | Lista resultante: {mi_lista}")  # ['D1', 'D3', 'D4']
```
</details>


#### Borrado en una Lista Enlazada (*LinkedList*)

En una lista enlazada, borrar consiste en retirar un nodo redefiniendo las referencias que apuntan a él; al quedar sin referencias activas, el recolector de basura libera la memoria ocupada por ese nodo. Además, a diferencia del arreglo, el ajuste de memoria ocurre en tiempo y espacio constantes **$O(1)$** en cada eliminación, sin dejar celdas vacías desperdiciadas.

Se distinguen tres casos principales en una **lista simplemente enlazada**:

1. **Eliminar el primer nodo (`head`):** Basta con avanzar la referencia principal al segundo nodo (`self.head = self.head.next`) y, si se desea limpieza explícita, anular el enlace saliente del nodo retirado. Toma tiempo constante **$O(1)$** tanto en el mejor como en el peor caso.

2. **Eliminar en posición intermedia `i` o por valor (`remove(item)`):**
   * **Por posición:** Se avanza un puntero auxiliar `probe` desde `head` hasta el nodo inmediatamente anterior (`i - 1`) y se desengancha el nodo objetivo mediante `probe.next = probe.next.next`.
   * **Por valor:** Se recorren los nodos con dos punteros —`current` (iniciando en `head`) y `previous` (iniciando en `None`)— avanzando en tándem (`previous = current`, luego `current = current.next`, orden crítico para no perder la posición) hasta localizar el dato. Si `previous` sigue siendo `None`, se elimina la cabeza; de lo contrario, se ejecuta `previous.next = current.next`, lo que también cubre el caso en que `current` sea el último nodo porque su siguiente es `None`.
   * **Complejidad:** Requiere tiempo lineal **$O(n)$** en promedio debido a la búsqueda secuencial del nodo previo.
   
3. **Eliminar el último nodo (`tail`):** En una lista simplemente enlazada, incluso si se mantiene un puntero directo `tail` al último nodo, **no es posible retroceder**; por ello se debe recorrer desde `head` hasta el penúltimo nodo para fijar su enlace `next` en `None` y actualizar `tail`, lo que convierte el borrado del final en una operación lineal **$O(n)$**.

> **Cómo lo resuelven las listas doblemente enlazadas:** Al guardar cada nodo dos enlaces (`prev` y `next`), permiten eliminar tanto el primer nodo como el último en **$O(1)$** (retrocediendo directamente con `tail = tail.prev`), además de desconectar cualquier nodo intermedio ya ubicado `p` enlazando `p.prev.next = p.next` y `p.next.prev = p.prev`.
 
<details>
<summary>🖥️ Borrado en Lista Simplemente Enlazada</summary>

```python showLineNumbers
class Nodo:
    """Nodo de una lista simplemente enlazada."""
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.next = siguiente

class ListaEnlazada:
    def __init__(self):
        self.head = None

    def insertar_inicio(self, dato):
        self.head = Nodo(dato, self.head)

    def pop(self, i=0):
        """Elimina y retorna el nodo en la posición i: O(1) si i==0, O(n) en otro caso."""
        if self.head is None or i < 0:
            raise IndexError("Lista vacía o índice inválido")

        # Caso 1: Eliminar el primer nodo -> O(1)
        if i == 0:
            eliminado = self.head.dato
            self.head = self.head.next
            return eliminado

        # Caso 2: Ubicar el nodo previo (i - 1) -> O(n)
        probe = self.head
        while i > 1 and probe.next is not None:
            probe = probe.next
            i -= 1

        if probe.next is None:
            raise IndexError("Índice fuera de rango")

        # Desenganche del nodo objetivo en O(1)
        eliminado = probe.next.dato
        probe.next = probe.next.next
        return eliminado

    def remove(self, item):
        """Elimina la primera ocurrencia de item usando previous y current: O(n)."""
        current = self.head
        previous = None
        found = False

        while current is not None and not found:
            if current.dato == item:
                found = True
            else:
                previous = current
                current = current.next

        if not found:
            raise ValueError(f"Elemento {item} no encontrado")

        if previous is None:
            self.head = current.next
        else:
            previous.next = current.next

    def __str__(self):
        valores = []
        actual = self.head
        while actual is not None:
            valores.append(str(actual.dato))
            actual = actual.next
        return " -> ".join(valores) + " -> None"

le = ListaEnlazada()
for val in ["D4", "D3", "D2", "D1"]:
    le.insertar_inicio(val)

print("Inicial:", le)                # D1 -> D2 -> D3 -> D4 -> None
print("pop(1):", le.pop(1))          # D2 (desenganche entre D1 y D3)
print("Tras pop(1):", le)            # D1 -> D3 -> D4 -> None
le.remove("D3")
print("Tras remove('D3'):", le)      # D1 -> D4 -> None
```
</details>


<center>
<figure>
![](img/lista_borrado_estructura.png)
<figcaption>Borrar en posición intermedia cuesta O(n) desplazamientos en arreglo vs. O(1) en enlace. Comparativa visual del método pop(1) / remove('D2') en listas basadas en arreglo y listas enlazadas.</figcaption>
</figure>
</center>


#### Comparativa de Complejidad

En tu panel de Studio se ha generado la visualización **`lista_borrado_estructura.png`**, donde se comparan ambos mecanismos al retirar `"D2"` de la posición `1`: el desplazamiento a la izquierda (`items[j] = items[j + 1]`) en la lista basada en arreglo frente al desenganche directo del puntero (`probe.next = probe.next.next`) en la lista enlazada.

| Posición de borrado | Lista basada en Arreglo (`list` / `ArrayList`) | Lista Simplemente Enlazada | Lista Doblemente Enlazada (con `tail`) |
| :--- | :---: | :---: | :---: |
| **Al inicio** (`i = 0`) | **$O(n)$** (desplaza $n - 1$ elementos) | **$O(1)$** (mueve `head`) | **$O(1)$** (mueve `head` y anula `prev`) |
| **En posición intermedia `i` / por valor** | **$O(n)$** (acceso $O(1)$, desplazamiento $O(n)$) | **$O(n)$** (búsqueda $O(n)$, desenganche $O(1)$) | **$O(n)$** (búsqueda $O(n)$, reenlace $O(1)$) |
| **Al final** (`i = n - 1`) | **$O(1)$** (sin desplazamiento) | **$O(n)$** (debe ubicar el penúltimo nodo) | **$O(1)$** (retrocede desde `tail` con `prev`) |

🔄 Si quieres cerrar este bloque de listas enlazadas, podemos implementar en Python una **lista doblemente enlazada con nodo centinela** (como la usada en editores de texto e iteradores bidireccionales) o pasar a las listas de acceso restringido: **pilas (LIFO) y colas (FIFO)**.


## **Lista enlazada**

<center>
<figure>
![lista enlazada](img/lista_enlazada.png)
<figcaption>Estructura en memoria de una lista simplemente enlazada.</figcaption>
</figure>
</center>

Imagina que en lugar de guardar tus cosas en una fila de casilleros uno al lado del otro (como ocurre en un arreglo), participas en una **búsqueda del tesoro**.

* Cada pista está guardada en un lugar cualquiera de la ciudad (la memoria RAM), sin importar qué tan lejos estén entre sí.
* En cada parada encuentras dos cosas: el **tesoro o dato** que buscabas y una **nota con la dirección exacta** de la siguiente parada.
* Para no perderte, solo necesitas recordar la dirección de la **primera parada** (la cabeza o *head*). Cuando llegas al final, la última nota simplemente dice "aquí termina el recorrido".

En programación, eso es una **lista enlazada**: una colección de elementos dispersos en la memoria que se mantienen unidos gracias a que cada uno "apunta" o conoce la dirección del siguiente.


### Definición Técnica 

Una **lista enlazada** es una **estructura de datos dinámica y lineal** constituida por un conjunto de elementos del mismo tipo denominados **nodos**, conectados entre sí a través de una o más **referencias** (o punteros).

A diferencia de los arreglos estáticos, que requieren un bloque de memoria contigua y un tamaño fijo, una lista enlazada desacopla el **orden lógico** de la secuencia de su **ubicación física** en la memoria. Sus características técnicas fundamentales son:

* **Memoria no contigua:** Los nodos se alojan dinámicamente en fragmentos dispersos de la memoria (por ejemplo, en el *object heap* en Python o Java) a medida que el programa los necesita.


* **Tamaño dinámico:** Crece y decrece en tiempo de ejecución. Al insertar o eliminar un elemento, solo se reajustan las referencias; no es necesario desplazar físicamente el resto de los datos.


* **Estructura recursiva:** Desde un punto de vista conceptual, una lista enlazada es una estructura recursiva porque cada nodo contiene una referencia al primer nodo de una sublista más pequeña.


* **Acceso secuencial:** No permite el acceso aleatorio directo por índice en tiempo constante $O(1)$. Para llegar a una posición específica, el programa debe iniciar en la referencia externa principal (**cabeza** / *head*) y seguir los enlaces uno por uno hasta alcanzar el nodo deseado, lo que toma tiempo lineal $O(n)$.


### Estructura Interna

#### A. Anatomía de un Nodo

El bloque básico de construcción es el **nodo** (un objeto en lenguajes orientados a objetos como Python o Java). Está compuesto como mínimo por dos campos:

1. **Campo de información (`info` / `data`):** Almacena el dato útil (números, texto, objetos complejos, etc.).

2. **Campo(s) de referencia (`enlace` / `next` / `prev`):** Es una autorreferencia del mismo tipo de nodo que almacena la dirección de memoria del nodo adyacente. Si no hay un siguiente nodo, toma un valor nulo (`None` en Python, `null` en Java/C++).


#### B. Variantes Principales

Según cómo se conecten sus referencias, las listas enlazadas se clasifican en tres tipos principales:

* **Lista Simplemente Enlazada:** Cada nodo contiene el dato y una única referencia al nodo siguiente (*sucesor*). El último nodo apunta a `None`/`null`. Permite recorridos en una sola dirección (de inicio a fin).

* **Lista Doblemente Enlazada:** Cada nodo almacena el dato y **dos referencias**: una al nodo anterior (*predecesor* o izquierda) y otra al siguiente (*sucesor* o derecha). Facilita el recorrido bidireccional y simplifica las inserciones y borrados frecuentes desde cualquier punto.


* **Lista Circular (Sencilla o Doble):** El enlace del último nodo no apunta a nulo, sino que regresa al primer nodo formando un anillo continuo. En las circulares dobles, además, el enlace anterior del primer nodo apunta al último. No existe ningún valor nulo en sus enlaces, por lo que al recorrerlas se debe controlar cuándo se vuelve al punto de partida para evitar bucles infinitos.



### Análisis de Rendimiento

En una lista simplemente enlazada con $n$ elementos, el costo computacional de las operaciones básicas es el siguiente:

| Operación | Complejidad de Tiempo | Razón Técnica |
| --- | --- | --- |
| **Acceso / Reemplazo en posición $i$** | $O(n)$ (caso promedio) | Requiere recorrer los enlaces secuencialmente desde la cabeza. |
| **Inserción / Eliminación al inicio** | $O(1)$ (mejor y peor caso) | Solo se crea o desengancha el nodo y se actualiza la referencia `head`. |
| **Inserción / Eliminación en posición $i$** | $O(n)$ (caso promedio) | El enlace se ajusta en $O(1)$, pero primero hay que buscar la posición $i$. |
| **Redimensionamiento** | $O(1)$ por operación | No requiere copiar todo el bloque a un nuevo espacio de memoria.



*Nota sobre memoria:* Aunque una lista enlazada evita desperdiciar espacio preasignando memoria fija, introduce un **costo extra de memoria** porque cada nodo debe almacenar una o dos referencias adicionales además del dato. En Python y Java, la memoria de los nodos eliminados es recuperada automáticamente por el recolector de basura (*garbage collector*).


### Usos y aplicaciones

Las listas enlazadas son fundamentales en la ingeniería de software y sirven como base para problemas complejos:

* **Implementación de Pilas (Stacks) y Colas (Queues):** Una lista enlazada permite que las operaciones `push()`/`pop()` en una pila y `enqueue()`/`dequeue()` en una cola se ejecuten en tiempo constante $O(1)$ manteniendo referencias a los extremos.

* **Gestión de Memoria Dinámica (*Heap-Storage Management*):** Las máquinas virtuales (como la PVM de Python) utilizan listas enlazadas para rastrear los segmentos de memoria libre disponibles en el *object heap* y asignarlos a nuevos objetos.

* **Procesadores de Texto:** Las listas doblemente enlazadas son ideales para gestionar líneas o párrafos de un documento, permitiendo insertar, borrar y moverse hacia adelante o atrás sin desplazar todo el texto en memoria.

* **Listas de Adyacencia en Grafos:** Para representar redes, mapas o conexiones entre vértices, se suele utilizar un arreglo de listas enlazadas donde cada lista guarda los vecinos de un vértice.

* **Sistemas de Archivos y Colas Circulares:** Permiten organizar bloques de datos no contiguos en un disco duro o simular turnos y colas circulares mediante listas circulares enlazadas.




### Ejemplo en Python

El siguiente código implementa una **Lista Simplemente Enlazada** en Python siguiendo el patrón clásico de las clases `Nodo` y `ListaEnlazada`, y utiliza `matplotlib` para generar una representación visual de los nodos, sus datos y las referencias que los enlazan en la memoria no contigua.

<details>
<summary>🖥️ Lista Simplemente Enlazada</summary>

```python showLineNumbers
import matplotlib.pyplot as plt
import matplotlib.patches as patches

# 1. Definición de la clase Nodo
class Nodo:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente

# 2. Definición de la clase Lista Enlazada
class ListaEnlazada:
    def __init__(self):
        self.head = None  # Referencia al primer nodo

    def insertar_inicio(self, dato):
        """Inserta un nuevo nodo al principio en tiempo O(1)"""
        nuevo_nodo = Nodo(dato, self.head)
        self.head = nuevo_nodo

    def obtener_nodos(self):
        """Recorre la lista y retorna tuplas (dato, dirección_mem, sig_dirección)"""
        recorrido = []
        actual = self.head
        while actual is not None:
            dir_actual = hex(id(actual))[-4:]
            dir_sig = hex(id(actual.siguiente))[-4:] if actual.siguiente else "None"
            recorrido.append((actual.dato, dir_actual, dir_sig))
            actual = actual.siguiente
        return recorrido

# Creamos y poblamos la lista
mi_lista = ListaEnlazada()
for valor in [93, 77, 54, 26]:
    mi_lista.insertar_inicio(valor)

nodos = mi_lista.obtener_nodos()

# 3. Visualización Gráfica en fondo blanco plano
fig, ax = plt.subplots(figsize=(10, 3.5), facecolor='white')
ax.set_title('Estructura en Memoria de una Lista Simplemente Enlazada (Python)', 
             fontsize=13, fontweight='bold', pad=15)
ax.set_xlim(0, 10.5)
ax.set_ylim(0, 2.5)
ax.axis('off')

# Etiqueta head (referencia externa)
ax.text(0.4, 1.2, 'head', ha='center', va='center', fontsize=11, fontweight='bold', color='#1a5276')
ax.annotate('', xy=(1.2, 1.2), xytext=(0.7, 1.2),
            arrowprops=dict(arrowstyle='->', lw=2, color='#1a5276'))

x_positions = [1.2, 3.5, 5.8, 8.1]
node_w, node_h = 1.6, 0.9

for i, (dato, mi_dir, sig_dir) in enumerate(nodos):
    x = x_positions[i]
    # Caja de dato (info)
    ax.add_patch(patches.Rectangle((x, 0.75), node_w * 0.55, node_h, 
                                   linewidth=1.8, edgecolor='#2c3e50', facecolor='#d6eaf8'))
    # Caja de enlace (next)
    ax.add_patch(patches.Rectangle((x + node_w * 0.55, 0.75), node_w * 0.45, node_h, 
                                   linewidth=1.8, edgecolor='#2c3e50', facecolor='#85c1e9'))
    
    # Textos internos
    ax.text(x + node_w * 0.275, 1.2, f'{dato}', ha='center', va='center', fontsize=12, fontweight='bold')
    ax.text(x + node_w * 0.775, 1.2, f'{sig_dir}', ha='center', va='center', fontsize=8, color='#1b4f72')
    
    # Dirección real en el heap de Python
    ax.text(x + node_w / 2, 0.45, f'Dir: ...{mi_dir}', ha='center', va='center', fontsize=9, color='#566573')
    ax.text(x + node_w * 0.275, 1.8, 'dato', ha='center', va='center', fontsize=8, color='#566573')
    ax.text(x + node_w * 0.775, 1.8, 'next', ha='center', va='center', fontsize=8, color='#566573')
    
    # Flecha hacia el siguiente nodo
    if i < len(nodos) - 1:
        ax.annotate('', xy=(x_positions[i+1], 1.2), xytext=(x + node_w, 1.2),
                    arrowprops=dict(arrowstyle='->', lw=1.8, color='#2c3e50'))

plt.tight_layout()
plt.show()
```
</details>


## **Lista doblemente enlazada**

<center>
<figure>
![lista doble enlazada](img/lista_doble_enlazada.png)
<figcaption>Estructura de una lista doblemente enlazada (head y tail).</figcaption>
</figure>
</center>

Si una lista simplemente enlazada es como una búsqueda del tesoro donde solo puedes ir *hacia adelante*, una **lista doblemente enlazada** es como un **libro que puedes leer en ambas direcciones** o un **vagón de tren** que está enganchado tanto al vagón de adelante como al de atrás.

* En cada parada (nodo), además de guardar el **dato**, tienes dos notas: una con la dirección del **siguiente elemento** y otra con la dirección del **elemento anterior**.
* Además, el encargado de la estación conoce tanto la dirección del **primer vagón** (`head` o cabeza) como la del **último vagón** (`tail` o cola).
* Esto hace que avanzar o retroceder sea sumamente sencillo, y desenganchar un vagón (eliminarlo) o meter uno nuevo sea rápido y ordenado porque ambos vecinos conocen su conexión.


### Definición técnica

Una **lista doblemente enlazada** (*doubly linked list*) es una estructura de datos dinámica y lineal conformada por una colección de nodos almacenados en posiciones de memoria no necesariamente contiguas, donde cada nodo posee **dos referencias** (o punteros): una a su nodo predecesor y otra a su nodo sucesor.

A diferencia de las listas de enlace sencillo, esta disposición desacopla el recorrido en una sola dirección y ofrece las siguientes características técnicas:

* **Navegación bidireccional:** Permite recorrer la lista tanto de inicio a fin (siguiendo las referencias *siguiente* o `next`) como de fin a inicio (siguiendo las referencias *anterior* o `previous`).


* **Acceso directo a ambos extremos:** Mediante dos referencias externas —`cabeza` (*head*) para el primer nodo y `cola` (*tail*) para el último—, es posible acceder inmediatamente al inicio y al final de la colección sin recorrerla.


* **Facilidad de modificación:** Al contar con el enlace al predecesor, las operaciones de inserción y eliminación de un nodo conocido o en los extremos requieren muy pocos movimientos de referencias y no obligan a desplazar el resto de los datos.


### Estructura interna

#### A. Anatomía de un Nodo Doblemente Enlazado

La unidad básica de construcción es un nodo (frecuentemente llamado `TwoWayNode` o `Nodo`) compuesto como mínimo por **tres campos**:

| Campo | Nombre común | Función técnica |
| --- | --- | --- |
| **Anterior** | `anterior` / `previous` / `back` / `izquierda` | Almacena la dirección de memoria del nodo predecesor. En el primer nodo vale `None` / `null` (enlace vacío). |
| **Información** | `info` / `data` / `dato` | Almacena el dato útil (un entero, texto u objeto complejo). |
| **Siguiente** | `proximo` / `next` / `derecha` | Almacena la dirección de memoria del nodo sucesor. En el último nodo vale `None` / `null` (enlace vacío).



#### Variantes Estructurales

1. **Lista Doblemente Enlazada Lineal:** El campo `anterior` del primer nodo y el campo `siguiente` del último nodo apuntan a vacío (`None` / `null`).


2. **Lista Doblemente Enlazada Circular:** El enlace `anterior` del primer nodo apunta al último nodo, y el enlace `siguiente` del último nodo apunta al primero, formando un anillo continuo sin enlaces vacíos.


3. **Lista Doble con Nodo Centinela (*Sentinel / Dummy Header Node*):** Es una técnica muy utilizada en implementaciones avanzadas (como en iteradores de listas) donde se agrega un nodo extra sin datos al inicio de la estructura. Este nodo apunta hacia adelante al primer dato real y hacia atrás al último dato real, simplificando drásticamente el código al evitar casos especiales cuando la lista está vacía.



### Operaciones fundamentales y rendimiento

Las operaciones básicas sobre una lista doblemente enlazada son:

* **Recorrido:** Puede realizarse en sentido directo (desde `head` usando `next`) o en sentido inverso (desde `tail` usando `previous`).
* **Inserción:** Se puede insertar un nuevo nodo al inicio, al final o en una posición intermedia actualizando hasta cuatro enlaces (los del nuevo nodo y los de sus dos nodos vecinos).
* **Eliminación:** Se desengancha el nodo ajustando el enlace `next` de su predecesor y el enlace `previous` de su sucesor. Al contar con un enlace directo a `tail`, eliminar el último elemento deja de ser una operación costosa.
* **Búsqueda:** Se avanza secuencialmente desde cualquiera de los extremos comparando el campo `info` con el valor buscado.



#### Complejidad

Para una lista doblemente enlazada con $n$ elementos:

* **Acceso o reemplazo en posición $i$:** $O(n)$ (requiere recorrer los enlaces secuencialmente).
* **Inserción / Eliminación al inicio (`head`):** $O(1)$.
* **Inserción / Eliminación al final (`tail`):** $O(1)$ (a diferencia de una lista simple, donde eliminar el último nodo cuesta $O(n)$).
* **Costo de memoria:** Requiere una cantidad lineal de memoria adicional respecto a un arreglo o una lista simple, ya que cada nodo debe almacenar **dos** referencias en lugar de una.



### Usos y aplicaciones

Las listas doblemente enlazadas son ideales cuando las inserciones, eliminaciones y desplazamientos bidireccionales son operaciones frecuentes:

* **Procesadores de texto:** Son la aplicación clásica; permiten gestionar cada línea o párrafo de forma individual y moverse hacia arriba o abajo en el documento sin desplazar todo el texto en memoria.
* **Iteradores de listas (*List Iterators*):** Permiten que un cursor navegue cómodamente tanto hacia adelante como hacia atrás, e inserte o elimine elementos en la posición actual.
* **Implementación de Colas Dobles (*Deques*), Pilas y Colas:** Gracias al acceso y modificación en tiempo constante $O(1)$ en ambos extremos, son la base de estructuras como `LinkedList` en Java y colas de doble extremo.


### Ejemplo  en Python

El siguiente código implementa una lista doblemente enlazada en Python utilizando herencia para el nodo (`Node` $\rightarrow$ `TwoWayNode`) y genera un diagrama esquemático en fondo blanco plano con `matplotlib` que muestra los dos enlaces por nodo y las referencias externas `head` y `tail`.

<details>
<summary>🖥️ Lista doblemente enlazada</summary>

```python showLineNumbers
import matplotlib.pyplot as plt
import matplotlib.patches as patches

# 1. Implementación en Python de los Nodos y la Lista Doblemente Enlazada
class Node:
    def __init__(self, data, next=None):
        self.data = data
        self.next = next

class TwoWayNode(Node):
    def __init__(self, data, previous=None, next=None):
        super().__init__(data, next)
        self.previous = previous

class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self, data):
        """Inserta un nodo al final en tiempo O(1)"""
        new_node = TwoWayNode(data, previous=self.tail, next=None)
        if self.head is None:
            self.head = self.tail = new_node
        else:
            self.tail.next = new_node
            self.tail = new_node

    def get_forward_list(self):
        """Recorrido de inicio a fin"""
        items = []
        cursor = self.head
        while cursor is not None:
            items.append(cursor.data)
            cursor = cursor.next
        return items

# Creamos y poblamos la lista
dll = DoublyLinkedList()
for valor in [10, 20, 30, 40]:
    dll.append(valor)

datos = dll.get_forward_list()

# 2. Visualización gráfica en fondo blanco plano
fig, ax = plt.subplots(figsize=(11, 3.8), facecolor='white')
ax.set_title('Estructura de una Lista Doblemente Enlazada (head y tail)', 
             fontsize=13, fontweight='bold', pad=15)
ax.set_xlim(0, 11)
ax.set_ylim(0, 2.8)
ax.axis('off')

x_positions = [1.3, 3.6, 5.9, 8.2]
w, h = 1.6, 0.9
y_box = 0.85

# Etiquetas externas head y tail
ax.text(0.45, y_box + h/2, 'head', ha='center', va='center', fontsize=11, fontweight='bold', color='#1a5276')
ax.annotate('', xy=(x_positions[0], y_box + h/2), xytext=(0.8, y_box + h/2),
            arrowprops=dict(arrowstyle='->', lw=2, color='#1a5276'))

ax.text(10.55, y_box + h/2, 'tail', ha='center', va='center', fontsize=11, fontweight='bold', color='#1e8449')
ax.annotate('', xy=(x_positions[-1] + w, y_box + h/2), xytext=(10.2, y_box + h/2),
            arrowprops=dict(arrowstyle='->', lw=2, color='#1e8449'))

for i, val in enumerate(datos):
    x = x_positions[i]
    # Tres compartimentos: previous | data | next
    ax.add_patch(patches.Rectangle((x, y_box), w*0.25, h, edgecolor='#1e8449', facecolor='#a9dfbf', lw=1.6))
    ax.add_patch(patches.Rectangle((x + w*0.25, y_box), w*0.5, h, edgecolor='#1e8449', facecolor='#d4efdf', lw=1.6))
    ax.add_patch(patches.Rectangle((x + w*0.75, y_box), w*0.25, h, edgecolor='#1e8449', facecolor='#a9dfbf', lw=1.6))
    
    # Valor del dato
    ax.text(x + w*0.5, y_box + h/2, str(val), ha='center', va='center', fontsize=12, fontweight='bold')
    
    # Etiquetas superiores de los campos
    ax.text(x + w*0.125, y_box + h + 0.18, 'prev', ha='center', va='center', fontsize=7.5, color='#566573')
    ax.text(x + w*0.5,   y_box + h + 0.18, 'data', ha='center', va='center', fontsize=7.5, color='#566573')
    ax.text(x + w*0.875, y_box + h + 0.18, 'next', ha='center', va='center', fontsize=7.5, color='#566573')
    
    # Indicadores de enlace vacío (None) en los extremos
    if i == 0:
        ax.text(x + w*0.125, y_box + h/2, 'Ø', ha='center', va='center', fontsize=11, fontweight='bold', color='#145a32')
    if i == len(datos) - 1:
        ax.text(x + w*0.875, y_box + h/2, 'Ø', ha='center', va='center', fontsize=11, fontweight='bold', color='#145a32')
    
    # Flechas bidireccionales entre nodos
    if i < len(datos) - 1:
        # Enlace next (arriba, izquierda a derecha)
        ax.annotate('', xy=(x_positions[i+1], y_box + h*0.7), xytext=(x + w, y_box + h*0.7),
                    arrowprops=dict(arrowstyle='->', lw=1.6, color='#1e8449'))
        # Enlace previous (abajo, derecha a izquierda)
        ax.annotate('', xy=(x + w, y_box + h*0.3), xytext=(x_positions[i+1], y_box + h*0.3),
                    arrowprops=dict(arrowstyle='->', lw=1.6, color='#145a32'))

plt.tight_layout()
plt.show()
```
</details>


## **Lista circular**

<center>
<figure>
![Lista circular](img/lista_circular.png)
<figcaption>Estructura en memoria: Lista circular simplemengte enlazada.</figcaption>
</figure>
</center>

Para comprender fácilmente qué es una **lista circular**, imagina una **pista de carreras en forma de anillo** o una **mesa redonda**:

* En una lista común (simple o doble), hay un principio y un final bien definidos; cuando llegas al último elemento, el camino termina en un muro vacío (`None` / `null`).
* En una **lista circular**, en cambio, el último corredor está conectado directamente con el primero. **No hay un final vacío**: si sigues avanzando paso a paso, simplemente vuelves al punto de partida y comienzas una nueva vuelta.
* Esto la convierte en una estructura "sin fin", ideal para situaciones donde las cosas se repiten en ciclos o turnos continuos.



### Definición

Una **lista circular** (*circular linked structure*) es una variante de las estructuras de datos dinámicas lineales enlazadas en la cual el último nodo de la secuencia no apunta a un valor nulo (`None` / `null`), sino que **apunta de regreso al primer nodo**, formando una estructura cerrada de tipo **anillo**.

Sus características técnicas fundamentales son:

* **Ausencia de enlaces nulos:** Ningún nodo de la lista contiene una referencia vacía (`null` / `None`); todos los enlaces apuntan a un nodo válido dentro de la misma estructura.

* **Punto de acceso externo:** Estructuralmente no posee ni principio ni fin absolutos, pero en la práctica se conserva una referencia externa (por ejemplo, `primerNodo`, `actual` o `head`) que sirve como punto de partida para acceder y recorrer el anillo.

* **Riesgo de bucles infinitos:** Debido a su naturaleza cíclica, al implementar recorridos o búsquedas es indispensable establecer una condición de parada clara (comprobar que no se haya regresado al nodo inicial), pues de lo contrario el programa entrará en un bucle infinito.





### Estructura interna y variantes

Según la cantidad de enlaces que posea cada nodo, las listas circulares se dividen en tres arquitecturas principales:

#### A. Lista Circular Sencilla

La estructura del nodo es idéntica a la de una lista simplemente enlazada, con dos campos: el dato (`info`) y una única referencia al siguiente nodo (`enlace` o `next`). La diferencia radica en que el último nodo enlaza con el primero. Si la lista tiene un solo nodo, este se apunta a sí mismo (`actual.setEnlace(actual)`).

#### B. Lista Circular Doblemente Enlazada

Cada nodo cuenta con un campo de información (`info`) y **dos referencias**: una hacia el nodo anterior (`izquierda` / `previous`) y otra hacia el nodo siguiente (`derecha` / `next`).

* El enlace **siguiente** del último nodo apunta al primer nodo.
* El enlace **anterior** del primer nodo apunta al último nodo.
Esta disposición facilita enormemente la manipulación de la lista en ambas direcciones desde cualquier nodo cercano.

#### C. Lista Circular con Nodo Centinela (*Dummy Header Node*)

Es una técnica muy utilizada en implementaciones avanzadas (como la clase `LinkedList` en Python). Se inserta un nodo ficticio al inicio que **no almacena datos**, pero actúa como marcador fijo del comienzo y el fin.

* Cuando la lista está vacía, las referencias del nodo centinela se apuntan a sí mismas (`head.previous = head.next = head`).
* El enlace `next` del centinela ubica siempre al primer nodo de datos, y su enlace `previous` ubica al último.


* **Ventaja:** Elimina la necesidad de mantener un puntero `tail` separado y simplifica el código de inserción y borrado, reduciendo todos los casos especiales a uno solo.


### Operaciones fundamentales

Las operaciones típicas sobre una lista circular incluyen:

* **Recorrido:** Se inicia en el nodo de referencia y se avanza siguiendo el campo de enlace hasta verificar que el cursor ha regresado exactamente al nodo inicial.


* **Inserción (anexar):** Si la lista está vacía, el nuevo nodo se enlaza consigo mismo. Si ya tiene elementos, el nuevo nodo se inserta entre el nodo `actual` (o último) y el primero, reajustando las referencias para mantener el anillo cerrado.


* **Eliminación (retirar):** Si solo existe un nodo, la referencia se anula (`None` / `null`). Si hay más elementos, se desengancha el nodo objetivo y se reconecta el nodo anterior directamente con el siguiente.



### Usos y Aplicaciones

Gracias a su capacidad para ciclar indefinidamente sin tener que reiniciar índices ni punteros nulos, las listas circulares se emplean en:

* **Simulación de colas circulares:** Permiten gestionar turnos o buffers donde los elementos atendidos o el puntero de lectura regresan automáticamente al inicio.


* **Problemas de eliminación por turnos (Problema de Josefo / *Josephus*):** Es una aplicación algorítmica clásica donde $n$ elementos dispuestos en círculo son eliminados cada $k$ pasos hasta que queda un único superviviente.


* **Juegos y simulaciones cíclicas:** Implementación de tableros, ruletas o sistemas de turnos continuos (por ejemplo, una ruleta americana).


* **Implementación de colecciones e iteradores:** A través del uso del nodo centinela (*dummy header*), sirven como estructura subyacente limpia y robusta para implementar listas doblemente enlazadas e iteradores bidireccionales.




### Ejemplo en Python

El siguiente código implementa una **Lista Circular Simplemente Enlazada** en Python y utiliza `matplotlib` para generar una representación gráfica en fondo blanco plano que ilustra claramente cómo el último nodo cierra el anillo apuntando de regreso al primero.

<details>
<summary>🖥️ Lista Circular Simplemente Enlazada</summary>

```python showLineNumbers
import matplotlib.pyplot as plt
import matplotlib.patches as patches

# 1. Implementación de la Lista Circular Sencilla
class Nodo:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente

class ListaCircular:
    def __init__(self):
        self.actual = None  # Referencia externa al nodo actual/último

    def esta_vacia(self):
        return self.actual is None

    def anexar(self, dato):
        nuevo = Nodo(dato)
        if self.esta_vacia():
            self.actual = nuevo
            self.actual.siguiente = self.actual  # Se apunta a sí mismo
        else:
            nuevo.siguiente = self.actual.siguiente  # Apunta al primero
            self.actual.siguiente = nuevo            # El último apunta al nuevo
            self.actual = nuevo                      # Actual avanza al nuevo

    def obtener_elementos(self):
        """Recorre el anillo deteniéndose al volver al inicio"""
        elementos = []
        if self.esta_vacia():
            return elementos
        
        inicio = self.actual.siguiente  # El primer nodo
        cursor = inicio
        while True:
            elementos.append(cursor.dato)
            cursor = cursor.siguiente
            if cursor == inicio:  # Condición de parada para evitar bucle infinito
                break
        return elementos

# Creamos y poblamos la lista circular
lc = ListaCircular()
for valor in [10, 20, 30, 40]:
    lc.anexar(valor)

datos = lc.obtener_elementos()  # [10, 20, 30, 40]

# 2. Visualización gráfica en fondo blanco plano
fig, ax = plt.subplots(figsize=(10, 3.8), facecolor='white')
ax.set_title('Estructura en Memoria: Lista Circular Simplemente Enlazada', 
             fontsize=13, fontweight='bold', pad=15)
ax.set_xlim(0, 10.5)
ax.set_ylim(0, 2.8)
ax.axis('off')

x_pos = [1.3, 3.6, 5.9, 8.2]
w, h = 1.5, 0.85
y_box = 1.1

# Etiqueta de referencia externa (inicio)
ax.text(0.45, y_box + h/2, 'inicio', ha='center', va='center', fontsize=10, fontweight='bold', color='#9a7d0a')
ax.annotate('', xy=(x_pos[0], y_box + h/2), xytext=(0.8, y_box + h/2),
            arrowprops=dict(arrowstyle='->', lw=2, color='#9a7d0a'))

for i, val in enumerate(datos):
    x = x_pos[i]
    # Caja de dato y caja de enlace
    ax.add_patch(patches.Rectangle((x, y_box), w*0.6, h, edgecolor='#9a7d0a', facecolor='#fcf3cf', lw=1.6))
    ax.add_patch(patches.Rectangle((x + w*0.6, y_box), w*0.4, h, edgecolor='#9a7d0a', facecolor='#f9e79f', lw=1.6))
    ax.text(x + w*0.3, y_box + h/2, str(val), ha='center', va='center', fontsize=12, fontweight='bold')
    
    ax.text(x + w*0.3, y_box + h + 0.18, 'info', ha='center', va='center', fontsize=8, color='#566573')
    ax.text(x + w*0.8, y_box + h + 0.18, 'next', ha='center', va='center', fontsize=8, color='#566573')
    
    # Flechas hacia el siguiente nodo
    if i < len(datos) - 1:
        ax.annotate('', xy=(x_pos[i+1], y_box + h/2), xytext=(x + w, y_box + h/2),
                    arrowprops=dict(arrowstyle='->', lw=1.8, color='#9a7d0a'))

# Flecha de retorno circular (desde el último nodo hacia el primero)
ax.annotate('', 
            xy=(x_pos[0] + w*0.3, y_box), 
            xytext=(x_pos[-1] + w*0.8, y_box),
            arrowprops=dict(arrowstyle='->', lw=2.0, color='#b7950b',
                            connectionstyle="bar,fraction=-0.16"))
ax.text(5.2, 0.35, 'Enlace de retorno al primer nodo (sin valor None / null)', 
        ha='center', va='center', fontsize=9.5, color='#7d6608', fontweight='bold')

plt.tight_layout()
plt.show()
```
</details>

## **Ejemplos**