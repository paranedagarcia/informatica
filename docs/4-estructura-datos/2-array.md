---
id: array
title: "Array"
sidebar_label: "📄 Array"
description: "Array en estructura de datos"
---
import YouTubeVideo from '@site/src/components/YouTubeVideo';

## **Arreglos**

En términos sencillos, un **array** (o arreglo) es como una fila de casilleros numerados del mismo tamaño colocados uno junto al otro: cada casillero guarda un dato y tiene un número de etiqueta (índice) que te permite ir directamente a él sin tener que revisar los anteriores.

Desde una perspectiva técnica, un array es una **colección finita, homogénea y ordenada de elementos**, agrupados bajo un único nombre de variable, que se almacenan en un **bloque de memoria contigua**. En su definición clásica, la longitud o capacidad física del array se fija al momento de su creación y sus elementos se indexan desde la posición `0` hasta `N - 1`, donde `N` es el tamaño del arreglo.

#### Cómo funciona el acceso directo en memoria

La propiedad más importante del array es el **acceso aleatorio (*random access*) en tiempo constante $O(1)$**: sin importar si el arreglo tiene 10 o 10 millones de elementos, el computador tarda exactamente la misma cantidad de pasos en leer o modificar el primer elemento que el último. Esto es posible porque las direcciones de memoria son consecutivas y la ubicación exacta de cualquier elemento se calcula mediante una fórmula aritmética directa:

$$
\text{Dirección}(i) = \text{Dirección}_{\text{Base}} + (i \times \text{Tamaño}_{\text{Celda}})
$$

* **$\text{Dirección}_{\text{Base}}$**: Es la dirección física en memoria del primer elemento del arreglo (`A`).
* **$i$**: Es el índice o posición del elemento que se desea consultar (`0 <= i < N`).
* **$\text{Tamaño}_{\text{Celda}}$**: Es una constante que indica cuántas celdas de memoria ocupa cada elemento (en referencias de Python equivale a `1` celda por elemento).

#### Arreglos estáticos, dinámicos y listas en Python

* **Arreglos estáticos vs. dinámicos:** En lenguajes antiguos (como FORTRAN o Pascal), la capacidad era estática y debía definirse en tiempo de compilación, lo que provocaba desperdicio de memoria si se reservaba de más o errores de desbordamiento si faltaba espacio. Los lenguajes modernos permiten **arrays dinámicos** cuya capacidad se define en tiempo de ejecución y puede ajustarse creando un nuevo bloque contiguo más grande (o más pequeño) y copiando los elementos existentes.

* **El rol de las listas en Python:** Aunque los programadores de Python utilizan habitualmente el tipo `list`, **la estructura de datos subyacente de una lista en Python es precisamente un array**. La diferencia clave es que un array estricto solo permite acceder, reemplazar por índice y consultar su longitud, mientras que la lista de Python automatiza el redimensionamiento dinámico para crecer o encogerse. Python también ofrece el módulo `array`, aunque limitado a almacenar datos numéricos.

* **Tamaño lógico, tamaño físico y factor de carga:** En implementaciones dinámicas, se distingue entre el **tamaño físico** (capacidad total reservada en memoria) y el **tamaño lógico** (cantidad real de elementos almacenados). Para medir el aprovechamiento de memoria se utiliza el **factor de carga**:

$$
\text{Factor de carga} = \frac{\text{Tamaño lógico}}{\text{Capacidad física}}
$$

* **Tamaño lógico**: Número de elementos actualmente guardados en el arreglo.
* **Capacidad física**: Total de celdas contiguas reservadas en memoria; un factor de `1` indica que el array está lleno y `0` que está vacío.

---

### Uso y Relevancia en Estructuras de Datos y Algoritmos

El array es la estructura fundamental sobre la que se construyen gran parte de las colecciones y algoritmos en computación:

1. **Base de otras estructuras de datos:** Sirve como estructura de almacenamiento interno para **listas**, **montículos (*heaps*)**, **tablas hash con direccionamiento abierto**, **pilas y colas** basadas en arreglos, y **matrices o arreglos multidimensionales** (donde cada elemento se ubica usando $n$ índices, uno por dimensión).
2. **Habilitador de algoritmos eficientes:** Al mantener los elementos contiguos y ordenados, permite ejecutar **búsqueda binaria** en tiempo logarítmico $O(\log n)$, frente a la búsqueda secuencial que requiere tiempo lineal $O(n)$ en el peor caso.
3. **Compromiso entre tiempo y espacio (*Trade-off*):** El array ofrece velocidad óptima de lectura y escritura por índice ($O(1)$), a costa de que las inserciones o eliminaciones en posiciones intermedias requieren **desplazar elementos** en tiempo lineal $O(n)$ y de que pueden quedar celdas vacías sin usar. En contraste, las estructuras enlazadas no desperdician memoria ni requieren desplazamientos al insertar, pero pierden el acceso aleatorio $O(1)$ y consumen memoria adicional para almacenar punteros.

| Operación en Array / Lista de Python | Complejidad Temporal (Big-O) | Motivo técnico |
| :--- | :---: | :--- |
| Acceso por índice (`a[i]`) | $O(1)$ | Cálculo directo de dirección en memoria contigua. |
| Reemplazo por índice (`a[i] = x`) | $O(1)$ | Sobrescritura directa en la dirección calculada. |
| Inserción / eliminación al final lógico (`append` / `pop()`) | $O(1)$ promedio | No requiere desplazar elementos existentes. |
| Inserción / eliminación en posición $i$ (`insert(i, x)` / `pop(i)`) | $O(n)$ | Exige desplazar los elementos posteriores hacia la derecha o izquierda. |
| Redimensionamiento de capacidad | $O(n)$ | Implica asignar un nuevo bloque contiguo y copiar todos los elementos. |
| Búsqueda secuencial (`in`) | $O(n)$ | En el peor caso debe comparar contra los $n$ elementos. |


### Array Estático
**Acceso $O(1)$ e Inserción con Desplazamiento $O(n)$**

Siguiendo el diseño clásico de un array con capacidad fija, este ejemplo muestra cómo encapsular el comportamiento estricto de un array en Python y cómo ocurre internamente el desplazamiento de elementos al insertar en una posición intermedia:

<details>
<summary>🖥️ Array</summary>

```python showLineNumbers
class ArrayEstatico:
    """Representa un array con capacidad física fija y acceso indexado O(1)."""

    def __init__(self, capacidad, valor_inicial=None):
        self._capacidad = capacidad
        self._items = [valor_inicial] * capacidad  # Bloque contiguo lógico

    def __len__(self):
        return self._capacidad

    def __getitem__(self, indice):
        # Acceso aleatorio O(1): cálculo directo sin recorrer elementos
        if not 0 <= indice < self._capacidad:
            raise IndexError("Índice fuera de rango")
        return self._items[indice]

    def __setitem__(self, indice, valor):
        # Reemplazo directo O(1)
        if not 0 <= indice < self._capacidad:
            raise IndexError("Índice fuera de rango")
        self._items[indice] = valor

    def insertar_con_desplazamiento(self, indice_objetivo, nuevo_valor, tamano_logico):
        """Inserta un elemento desplazando a la derecha los posteriores: O(n)."""
        if tamano_logico >= self._capacidad:
            raise OverflowError("Capacidad física llena; requiere redimensionar")
        # Desplazamiento de atrás hacia adelante para no sobrescribir datos
        for i in range(tamano_logico, indice_objetivo, -1):
            self._items[i] = self._items[i - 1]
        self._items[indice_objetivo] = nuevo_valor
        return tamano_logico + 1

    def __str__(self):
        return str(self._items)

# Uso práctico sobre el arreglo [31, 4, 15, 92, 6, 5, 3, None]
arr = ArrayEstatico(8)
datos =
for idx, val in enumerate(datos):
    arr[idx] = val
tam_logico = len(datos)

print("Estado inicial:", arr)
print("Acceso O(1) a arr:", arr)  # Devuelve 15 en tiempo constante

# Insertar 99 en el índice 2 obliga a desplazar
tam_logico = arr.insertar_con_desplazamiento(2, 99, tam_logico)
print("Tras insertar 99 en índice 2 (O(n)):", arr)
```
</details>


<center>
<figure>
![](img/array_estructura_memoria.png)
<figcaption>Ilustra el bloque de memoria contigua con el cálculo directo de dirección para `A` en $O(1)$ y, en el panel inferior, el desplazamiento secuencial $O(n)$ hacia la derecha al insertar `99` en esa misma posición. (Adaptación de Learning Algorithms).</figcaption>
</figure>
</center>
---

### Medición de Complejidad Algorítmica 
**($O(1)$ vs. $O(n)$) en Listas de Python**

En la práctica, elegir entre añadir elementos al final (`append`) o al inicio (`insert(0, x)`) tiene un impacto drástico en rendimiento porque el primero opera en $O(1)$ (sin desplazar elementos) mientras el segundo obliga a mover toda la colección en $O(n)$. El siguiente script reproduce una prueba de rendimiento comparativa:

<details>
<summary>🖥️ Complejidad algorítmica</summary>

```python showLineNumbers
import time

def medir_operaciones(n, repeticiones=1000):
    # 1. Append al final: O(1) promedio
    lista_append = list(range(n))
    inicio = time.perf_counter()
    for i in range(repeticiones):
        lista_append.append(i)
    tiempo_append_ms = (time.perf_counter() - inicio) * 1000

    # 2. Prepend al inicio (índice 0): O(n) por desplazamiento completo
    lista_prepend = list(range(n))
    inicio = time.perf_counter()
    for i in range(repeticiones):
        lista_prepend.insert(0, i)
    tiempo_prepend_ms = (time.perf_counter() - inicio) * 1000

    # 3. Remove desde el inicio (índice 0): O(n) por desplazamiento hacia la izquierda
    lista_remove = list(range(n))
    inicio = time.perf_counter()
    for _ in range(repeticiones):
        lista_remove.pop(0)
    tiempo_remove_ms = (time.perf_counter() - inicio) * 1000

    return tiempo_append_ms, tiempo_prepend_ms, tiempo_remove_ms

for n in :
    t_app, t_pre, t_rem = medir_operaciones(n)
    print(f"N={n:>7} | Append O(1): {t_app:.4f} ms | Prepend O(n): {t_pre:.2f} ms | Remove O(n): {t_rem:.2f} ms")
```
</details>



<center>
<figure>
![](img/array_complejidad_operaciones.png)
<figcaption>Grafica los tiempos empíricos documentados en la Tabla 6-1 para tamaños desde $N = 1.024$ hasta $N = 1.048.576$ elementos, mostrando cómo `Append` permanece constante en `0,004 ms` ($O(1)$), mientras `Prepend` y `Remove` crecen linealmente ($O(n)$) hasta alcanzar `45,45 ms` y `18,81 ms` respectivamente cuando $N$ supera el millón de elementos.</figcaption>
</figure>
</center>


## **Matriz Bidimensional (*Grid*)**

En términos sencillos, una **matriz bidimensional** (o ***grid***) es como una hoja de cálculo o un tablero de ajedrez: en lugar de tener una sola fila de casilleros numerados (como en un arreglo unidimensional), organiza los datos en **filas y columnas** formando una cuadrícula rectangular. Para encontrar cualquier dato, solo necesitas dos coordenadas: el número de fila y el número de columna.

Desde una perspectiva técnica, un arreglo bidimensional es una colección ordenada y estática de elementos del mismo tipo, estructurada en dos dimensiones con dimensiones fijas predeterminadas. Cada celda de la cuadrícula se identifica de forma única mediante un par de subíndices enteros `[fila][columna]` que comienzan en `0`.

### Implementación

En Python, un `Grid` rectangular se implementa convenientemente como un **arreglo de arreglos**:
* Un arreglo principal (de longitud igual al número de filas) almacena referencias a los arreglos de cada fila.
* Cada celda de ese arreglo superior apunta a otro arreglo (de longitud igual al número de columnas) que contiene los datos de esa fila específica.

Gracias a esta organización, las matrices bidimensionales son fundamentales para representar **tablas de datos**, **tableros de juegos**, **tablas financieras** y **matrices de adyacencia** en grafos (donde una cuadrícula $G$ de $N \times N$ indica con `1` o `0` si existe una arista entre el vértice $i$ y el vértice $j$).



### 🖥️ Ejemplo

El siguiente ejemplo en Python implementa una clase `Grid` siguiendo el diseño clásico de **arreglo de arreglos**, crea la cuadrícula de $4 \times 5$ con los valores ilustrativos de referencia y demuestra tanto el **acceso directo** en $O(1)$ como el **recorrido completo** para sumar sus elementos:

<details>
<summary>🖥️ Grid</summary>

```python showLineNumbers
class Grid:
    """Representa un arreglo bidimensional (matriz rectangular) mediante un arreglo de arreglos."""

    def __init__(self, rows, columns, fill_value=None):
        # Arreglo principal para las filas; cada fila es un arreglo de columnas
        self.data = [[fill_value] * columns for _ in range(rows)]

    def get_height(self):
        """Retorna la cantidad de filas."""
        return len(self.data)

    def get_width(self):
        """Retorna la cantidad de columnas."""
        return len(self.data)

    def __getitem__(self, index):
        """Habilita el acceso mediante doble subíndice: grid[fila][columna]."""
        return self.data[index]

    def __str__(self):
        """Retorna una representación tabular de la matriz."""
        resultado = ""
        for row in range(self.get_height()):
            for col in range(self.get_width()):
                resultado += f"{self.data[row][col]:>3} "
            resultado += "\n"
        return resultado

# 1. Creación de un Grid de 4 filas x 5 columnas inicializado en 0
grid = Grid(4, 5, 0)

# 2. Poblado de celdas mediante recorrido por filas y columnas: O(R * C)
for row in range(grid.get_height()):
    for column in range(grid.get_width()):
        grid[row][column] = int(str(row) + str(column))

print("Contenido del Grid (4x5):")
print(grid)

# 3. Acceso directo a una celda específica: O(1)
x = grid
print(f"Valor en grid: {x}")  # Imprime 23

# 4. Procesamiento completo (suma de todos los elementos): O(R * C)
suma_total = 0
for row in range(grid.get_height()):
    for column in range(grid.get_width()):
        suma_total += grid[row][column]

print(f"Suma total de los {grid.get_height() * grid.get_width()} elementos: {suma_total}")
```
</details>




<center>
<figure>
![](img/array_bidimensional_estructura.png)
<figcaption></figcaption>
</figure>
</center>

1. **Vista lógica ($4 \times 5$):** Muestra la cuadrícula rectangular con sus índices de fila (`0`–`3`) y columna (`0`–`4`), destacando la celda `grid = 23`.
2. **Representación interna en memoria:** Ilustra cómo `self.data` mantiene un arreglo de referencias hacia cuatro arreglos independientes de tamaño `5`, explicando por qué el acceso `grid` se resuelve en **2 pasos de tiempo constante $O(1)$** (primero se obtiene el arreglo de la fila `2` y luego se indexa la columna `3`).



### Análisis de complejidad

Si $R$ representa el número de filas (`get_height()`) y $C$ el número de columnas (`get_width()`), el tamaño total de la matriz es $N = R \times C$ celdas:

| Operación | Complejidad Temporal | Explicación técnica |
| :--- | :---: | :--- |
| **Acceso / modificación directa** (`grid[r][c]`) | $O(1)$ | Dos indexaciones directas sobre arreglos contiguos: primero a la fila `r` y luego a la columna `c`. |
| **Consultar dimensiones** (`get_height`, `get_width`) | $O(1)$ | Consulta directa de la longitud del arreglo principal o de su primera fila. |
| **Recorrido completo** (inicializar, imprimir o sumar) | $O(R \cdot C)$ | Requiere dos ciclos anidados: el ciclo externo recorre las $R$ filas y el interno las $C$ columnas. |
| **Búsqueda de un valor** | $O(R \cdot C)$ | En el peor caso (cuando el elemento no está o se ubica al final) debe inspeccionar todas las celdas. |



## **Matrices irregulares (*ragged*)**

En términos sencillos, una **matriz irregular** o ***ragged grid*** es como una estantería donde sabes exactamente cuántos estantes (filas) tienes, pero cada estante tiene un ancho distinto: uno puede guardar 3 cajas, el siguiente 6 y el último 9, en lugar de obligar a que todos midan lo mismo.

Desde una perspectiva técnica, a diferencia de las matrices bidimensionales rectangulares (que poseen dimensiones fijas de filas y columnas), un ***ragged grid*** mantiene un **número fijo de filas**, pero permite que el **número de columnas varíe en cada fila**.



### Implementación en memoria

Un *ragged grid* se implementa de forma natural mediante un **arreglo de listas o arreglos**:
* Existe un **arreglo principal** cuya longitud equivale al número fijo de filas.
* Cada posición de ese arreglo principal apunta a un **arreglo independiente** cuyo tamaño se ajusta exactamente a los datos que esa fila necesita almacenar.

**Por qué resulta relevante frente a un *grid* rectangular:**
1. **Ahorro de memoria:** En una matriz rectangular, todas las filas deben dimensionarse según la fila más larga, dejando celdas vacías sin utilizar si los datos son heterogéneos. Con un *ragged grid* de 3, 6 y 9 elementos por fila, solo se reservan $3 + 6 + 9 = 18$ celdas en lugar de las $3 \times 9 = 27$ que exigiría una matriz rectangular, evitando desperdiciar un 33% de espacio.

2. **Mantiene el acceso directo en $O(1)$:** El acceso mediante doble subíndice (`ragged[fila][columna]`) sigue ejecutándose en tiempo constante $O(1)$, ya que realiza dos indexaciones directas consecutivas sobre arreglos contiguos.

3. **Precaución al recorrerlo:** A diferencia de una clase `Grid` rectangular —donde basta consultar la longitud de la primera fila (`len(self.data)`) para conocer el ancho global—, en un *ragged grid* **cada fila debe consultarse por su propia longitud** al iterar, evitando errores de índice fuera de rango (`IndexError`).



### 🖥️ Ejemplo (filas de 3, 6 y 9 elementos)

Siguiendo el diseño clásico de un *ragged grid* con filas de longitudes 3, 6 y 9, el siguiente código implementa la estructura, puebla cada celda con un identificador `fila * 10 + columna`, muestra el acceso directo y recorre de forma segura sus filas variables:

<details>
<summary>🖥️ Matrix irregular (Ragged grid)</summary>

```python showLineNumbers
class RaggedGrid:
    """Representa una matriz irregular con número fijo de filas y ancho variable por fila."""

    def __init__(self, row_lengths, fill_value=0):
        # Arreglo principal de longitud fija; cada fila tiene su propia capacidad
        self.data = [[fill_value] * length for length in row_lengths]

    def get_height(self):
        """Retorna el número fijo de filas."""
        return len(self.data)

    def get_row_width(self, row):
        """Retorna el número de columnas específico de la fila indicada."""
        return len(self.data[row])

    def __getitem__(self, index):
        """Permite el acceso con doble subíndice: ragged[fila][columna]."""
        return self.data[index]

    def __str__(self):
        resultado = ""
        for row in range(self.get_height()):
            for col in range(self.get_row_width(row)):
                resultado += f"{self.data[row][col]:>3} "
            resultado += "\n"
        return resultado

# 1. Creación de un RaggedGrid con filas de longitudes 3, 6 y 9
ragged = RaggedGrid(, fill_value=0)

# 2. Poblado seguro respetando el ancho individual de cada fila: O(total_celdas)
for row in range(ragged.get_height()):
    for col in range(ragged.get_row_width(row)):
        ragged[row][col] = row * 10 + col

print("Contenido del RaggedGrid:")
print(ragged)

# 3. Acceso directo a una celda específica: O(1)
valor = ragged
print(f"Acceso O(1) a ragged: {valor}")  # Imprime 14
```
</details>

<center>
<figure>
![](img/array_ragged_grid-1.png)
</figure>
</center>

<center>
<figure>
![](img/array_ragged_grid-2.png)
<figcaption>Un Ragged grid de 3, 6, y 9 columnas ahorra un 33% de celdas frente a un grid rectangular. Comparación de estructura lógica y almacenamiento en memoria mediante arreglo de arreglos.</figcaption>
</figure>
</center>

Contrasta la **vista lógica** (18 celdas asignadas frente a las 9 celdas que se desperdiciarían en un arreglo rectangular de $3 \times 9$) con la **representación en memoria** (el arreglo principal `ragged.data` apuntando a tres arreglos independientes de tamaños 3, 6 y 9, junto al acceso $O(1)$ a `ragged`).

Si $R$ es el número de filas y $C_i$ representa la cantidad de columnas de la fila $i$, el número total de elementos almacenados es: 

$$
M = \sum_{i=0}^{R-1} C_i
$$

| Operación | Complejidad Temporal | Explicación técnica |
| :--- | :---: | :--- |
| **Acceso / modificación directa** (`ragged[r][c]`) | $O(1)$ | Dos indexaciones directas: primero a la referencia de la fila `r` y luego a la columna `c`. |
| **Consultar ancho de una fila** (`get_row_width(r)`) | $O(1)$ | Consulta directa de la longitud del arreglo correspondiente a la fila `r`. |
| **Recorrido completo** (poblar, imprimir o sumar) | $O(M) = O\left(\sum_{i=0}^{R-1} C_i\right)$ | Visita únicamente las $M$ celdas existentes, sin iterar sobre espacio vacío innecesario. |

🔍 Si seguimos avanzando en esta línea de estructuras multidimensionadas, podemos explorar cómo se extienden estos conceptos a los **arreglos tridimensionales (3D)** con profundidad, altura y anchura, o pasar a las **estructuras enlazadas** para comparar cuándo conviene usar nodos frente a arreglos.



## **Arreglos tridimensionales (3D)**

En términos sencillos, un **arreglo tridimensional (3D)** es como un edificio de apartamentos o una caja cúbica llena de cajas más pequeñas apiladas ordenadamente. Mientras que un *grid* bidimensional solo tiene filas (altura) y columnas (anchura) como una hoja de papel, el arreglo 3D añade una tercera dimensión —la **profundidad**— que equivale a apilar varias hojas o cuadrículas una detrás de otra.

Desde una perspectiva técnica, un arreglo multidimensional es una estructura compuesta por $n$ dimensiones, donde cada componente requiere exactamente $n$ índices (uno por cada dimensión) para ser referenciado. En el caso tridimensional, la estructura se define al crearse mediante tres parámetros: **profundidad (*depth*)**, **altura (*height*)** y **anchura (*width*)**. Su único límite teórico para seguir agregando dimensiones es la memoria disponible del computador.



### Desde *Grid* 2D hacia el Arreglo 3D

Al pasar de dos dimensiones a tres, la arquitectura y las operaciones del `Grid` se extienden de forma directa y simétrica:

1. **Estrategia de implementación (*Array de Grids*):** Así como un `Grid` bidimensional se implementa como un arreglo donde cada celda contiene un arreglo de columnas, una clase `Array3D` se construye convenientemente como un **arreglo principal de longitud igual a la profundidad**, donde cada posición almacena una instancia completa de `Grid(height, width)`.
2. **Consulta de dimensiones:** Además de los métodos `get_height()` y `get_width()` heredados del modelo 2D, el arreglo tridimensional incorpora `get_depth()` para inspeccionar el tamaño de la primera dimensión.
3. **Capacidad total de almacenamiento:** El número total de celdas se calcula multiplicando las tres dimensiones:

$$
N = D \times H \times W
$$

* **$D$ (`depth`)**: Cantidad de capas o cuadrículas apiladas en profundidad.
* **$H$ (`height`)**: Número de filas de cada capa.
* **$W$ (`width`)**: Número de columnas de cada capa.

4. **Indexación y recorridos anidados:** Cada elemento se consulta o modifica mediante tres subíndices enteros `[depth][row][column]`, y cualquier procesamiento completo de la estructura exige una estructura de control con **tres ciclos anidados** (uno por dimensión).


### 🖥️ Ejemplo: Clase `Array3D`

El siguiente ejemplo reutiliza la clase `Grid` vista anteriormente para construir `Array3D`. Siguiendo el patrón clásico de codificación posicional, cada celda `(depth, row, column)` se inicializa con un entero que representa sus tres coordenadas (por ejemplo, la posición `(2, 3, 3)` almacena `233`), y luego se recorre mostrando en cada línea todos los elementos que atraviesan la profundidad para una misma fila y columna:

<details>
<summary>🖥️ Array3D</summary>

```python showLineNumbers
class Grid:
    """Matriz bidimensional base (altura x anchura)."""
    def __init__(self, rows, columns, fill_value=0):
        self.data = [[fill_value] * columns for _ in range(rows)]

    def get_height(self):
        return len(self.data)

    def get_width(self):
        return len(self.data)

    def __getitem__(self, index):
        return self.data[index]

class Array3D:
    """Arreglo tridimensional implementado como un arreglo de Grids."""

    def __init__(self, depth, rows, columns, fill_value=0):
        # La primera dimensión (profundidad) contiene 'depth' objetos Grid
        self.data = [Grid(rows, columns, fill_value) for _ in range(depth)]

    def get_depth(self):
        """Retorna la profundidad (cantidad de capas Grid)."""
        return len(self.data)

    def get_height(self):
        """Retorna la altura (filas de cada Grid)."""
        return self.data.get_height()

    def get_width(self):
        """Retorna la anchura (columnas de cada Grid)."""
        return self.data.get_width()

    def __getitem__(self, index):
        """Habilita la indexación triple: cube[depth][row][column]."""
        return self.data[index]

# 1. Crear un arreglo 3D de profundidad=3, altura=4 y anchura=4 (48 celdas)
cube = Array3D(depth=3, rows=4, columns=4)

# 2. Inicializar cada celda con sus coordenadas (d, r, c) -> d*100 + r*10 + c: O(D * H * W)
for d in range(cube.get_depth()):
    for r in range(cube.get_height()):
        for c in range(cube.get_width()):
            cube[d][r][c] = d * 100 + r * 10 + c

# 3. Acceso directo a una coordenada específica: O(1)
print(f"Valor en cube: {cube}")  # Imprime 233

# 4. Recorrido por fila y columna atravesando la profundidad (de frente hacia el fondo)
print("Elementos agrupados por (fila, columna) a lo largo de la profundidad:")
for r in range(cube.get_height()):
    for c in range(cube.get_width()):
        linea_profundidad = [f"{cube[d][r][c]:03d}" for d in range(cube.get_depth())]
        print(f"({r}, {c}) -> {' | '.join(linea_profundidad)}")
```
</details>

<center>
<figure>
![](img/array_3d_estructura.png)
<figcaption></figcaption>
</figure>
</center>


1. **Vista lógica por capas (izquierda):** Las 3 capas de profundidad (`d = 0`, `d = 1`, `d = 2`) de dimensión $4 \times 4$, destacando cómo los ejes de anchura, altura y profundidad ubican directamente la celda `cube = 233`.
2. **Implementación interna (derecha):** Cómo `self.data` mantiene 3 referencias a objetos `Grid(4, 4)` independientes, resolviendo el acceso triple en 3 saltos constantes.

| Operación en `Array3D` | Complejidad Temporal | Explicación técnica |
| :--- | :---: | :--- |
| **Acceso / escritura directa** (`cube[d][r][c]`) | $O(1)$ | Tres indexaciones directas consecutivas: capa `d`, fila `r` y columna `c`. |
| **Consultar dimensiones** (`get_depth`, `get_height`, `get_width`) | $O(1)$ | Lectura directa de la longitud de cada nivel de arreglo. |
| **Recorrido completo** (inicialización o impresión) | $O(D \cdot H \cdot W)$ | Requiere tres ciclos anidados para visitar cada una de las $D \times H \times W$ celdas. |


## **🖥️ Ejemplos**

Los arreglos (*arrays*) en Python —tanto mediante el tipo integrado `list` como a través de clases encapsuladas— permiten resolver problemas que van desde el almacenamiento secuencial elemental hasta la implementación de árboles binarios completos sin usar punteros. A continuación se presentan **cuatro ejemplos progresivos** (de simple a alta complejidad).

### Acceso Directo

En términos sencillos, este patrón funciona como leer o escribir en un casillero conociendo su número exacto: no importa cuántos casilleros haya en la fila, vas directo al que necesitas.

Técnicamente, como los elementos se ubican en memoria contigua, el acceso y el reemplazo por índice (`a[i]`) se resuelven sumando un desplazamiento a la dirección base del bloque, lo que garantiza una complejidad constante $O(1)$ tanto en el mejor como en el peor caso. Además, agregar un elemento al final lógico (`append`) también opera en tiempo promedio $O(1)$ siempre que exista capacidad disponible.

<details>
<summary>🖥️ Acceso directo</summary>

```python showLineNumbers
# Arreglo de temperaturas registradas (acceso indexado O(1))
temperaturas =

# Lectura directa en tiempo constante: O(1)
lectura = temperaturas  # 42

# Reemplazo directo en posición existente: O(1)
temperaturas = 44

# Inserción al final lógico: O(1) promedio (sin desplazar elementos)
temperaturas.append(80)

print(f"Lectura en índice 3: {lectura} | Arreglo actualizado: {temperaturas}")
```
</details>

<center>
<figure>
![](img/array_ejemplo_basico.png)
<figcaption></figcaption>
</figure>
</center>

### Búsqueda Binaria

Si buscas una palabra en un diccionario ordenado, no empiezas por la primera página: abres por la mitad y descartas la mitad donde sabes que no está.

La **búsqueda binaria (*Binary Array Search*)** aprovecha el acceso directo $O(1)$ de un arreglo ordenado para descartar la mitad del espacio de búsqueda en cada iteración mediante los índices `lo`, `hi` y `mid`. Es fundamental pasar los índices en lugar de usar rebanadas (*slicing* como `A[:mid]`), ya que en Python el operador de *slice* tiene un costo $O(k)$ que degradaría la eficiencia logarítmica.

En el peor caso (cuando el objetivo no existe), la cantidad de comparaciones $k$ equivale a cuántas veces puede dividirse $n$ entre $2$ hasta llegar a $1$:

$$
\frac{n}{2^k} = 1 \implies k = \log_2 n
$$

* **$n$**: Tamaño total del arreglo ordenado.
* **$k$**: Número máximo de divisiones o comparaciones en el peor caso (por ejemplo, en un arreglo de $1.048.575$ elementos bastan como máximo $20$ comparaciones).


<details>
<summary>🖥️ Búsqueda binaria</summary>

```python showLineNumbers
def busqueda_binaria(arreglo, objetivo):
    """Retorna el índice del objetivo en O(log n) o -1 si no existe."""
    lo = 0
    hi = len(arreglo) - 1

    while lo <= hi:
        mid = (lo + hi) // 2
        if objetivo < arreglo[mid]:
            hi = mid - 1      # Descarta la mitad derecha
        elif objetivo > arreglo[mid]:
            lo = mid + 1      # Descarta la mitad izquierda
        else:
            return mid        # Mejor caso: O(1)
    return -1                 # Peor caso: O(log2 n)

datos_ordenados =
indice = busqueda_binaria(datos_ordenados, 45)
print(f"Objetivo 45 encontrado en el índice: {indice}")  # Salida: 5
```
</details>


<center>
<figure>
![](img/array_ejemplo_intermedio.png)
<figcaption></figcaption>
</figure>
</center>

### Arreglo Circular para una Cola

En una fila de atención implementada sobre un arreglo normal, si retiras al primero de la fila (`pop(0)`), tendrías que mover a todas las personas restantes un paso hacia adelante en $O(n)$. La solución es imaginar que el final del arreglo se conecta con el principio formando un anillo.

El **arreglo circular** mantiene dos punteros (`front` y `rear`) y un contador lógico de elementos. Cuando cualquiera de los punteros alcanza el final físico del arreglo, se reinicia a `0` mediante aritmética modular, logrando que tanto `enqueue` como `dequeue` se ejecuten en $O(1)$ sin desplazar elementos:

$$
\text{Siguiente}_{\text{índice}} = (\text{índice} + 1) \bmod C
$$

* **$\text{índice}$**: Posición actual de `front` o `rear`.
* **$C$**: Capacidad física del arreglo; cuando el contador lógico iguala a $C$, la capacidad se duplica ($2 \times C$) y los elementos se copian linealmente desde el índice `0`.


<details>
<summary>🖥️ Arreglo circular</summary>

```python showLineNumbers
class ColaCircular:
    """Cola FIFO sobre arreglo circular con redimensionamiento geométrico."""

    def __init__(self, capacidad_inicial=6):
        self._items = [None] * capacidad_inicial
        self._front = 0
        self._rear = -1
        self._size = 0

    def enqueue(self, valor):
        """Inserta al final en O(1) amortizado."""
        if self._size == len(self._items):
            self._redimensionar(2 * len(self._items))
        self._rear = (self._rear + 1) % len(self._items)
        self._items[self._rear] = valor
        self._size += 1

    def dequeue(self):
        """Extrae del frente en O(1) sin desplazar elementos."""
        if self._size == 0:
            raise IndexError("La cola está vacía")
        valor = self._items[self._front]
        self._items[self._front] = None
        self._front = (self._front + 1) % len(self._items)
        self._size -= 1
        return valor

    def _redimensionar(self, nueva_capacidad):
        nuevo = [None] * nueva_capacidad
        for k in range(self._size):
            nuevo[k] = self._items[(self._front + k) % len(self._items)]
        self._items = nuevo
        self._front = 0
        self._rear = self._size - 1

cola = ColaCircular(6)
for d in ["D1", "D2", "D3", "D4"]:
    cola.enqueue(d)
print("Desencolado:", cola.dequeue(), "|", cola.dequeue())  # Libera índices 0 y 1
cola.enqueue("D5")
cola.enqueue("D6")  # Envuelve hacia el inicio del arreglo físico
print("Estado interno circular:", cola._items)
```
</details>


<center>
<figure>
![](img/array_ejemplo_alto.png)
<figcaption></figcaption>
</figure>
</center>

### Montículo Binario Máximo

Aunque los árboles suelen implementarse con nodos y punteros, un **árbol binario completo** —como un *Max-Heap*, donde cada padre es mayor o igual que sus hijos— puede aplanarse en un arreglo contiguo sin desperdiciar memoria en referencias.

En una indexación basada en `1` (dejando libre la posición `0` para simplificar el cálculo), las relaciones jerárquicas de cualquier nodo en el índice $i$ se calculan aritméticamente en tiempo $O(1)$:

$$
\text{Padre}(i) = \lfloor i / 2 \rfloor \qquad \text{Hijo}_{\text{izq}}(i) = 2i \qquad \text{Hijo}_{\text{der}}(i) = 2i + 1
$$

* **$i$**: Índice del nodo actual dentro del arreglo (`1 <= i <= n`).
* **$\lfloor i / 2 \rfloor$**: División entera hacia abajo que ubica al nodo padre directo.
* **$2i$ y $2i + 1$**: Posiciones exactas de los hijos izquierdo y derecho por nivel.

Al insertar un elemento al final y hacerlo "flotar" (*swim*) o al extraer la raíz máxima y "hundir" (*sink*) el reemplazo, la altura del árbol limita los intercambios a un máximo de $\log_2 n$, garantizando $O(\log n)$ por operación y permitiendo algoritmos como **Heap Sort** en $O(n \log n)$.


<details>
<summary>🖥️ Montículo binario</summary>

```python showLineNumbers
class MaxHeapArray:
    """Max-Heap implementado sobre un arreglo (indexación base 1)."""

    def __init__(self):
        self._storage = [None]  # Índice 0 sin uso para simplificar aritmética

    def insertar(self, valor):
        """Inserta al final y restablece el orden hacia arriba (swim): O(log n)."""
        self._storage.append(valor)
        i = len(self._storage) - 1
        while i > 1 and self._storage[i] > self._storage[i // 2]:
            self._storage[i], self._storage[i // 2] = self._storage[i // 2], self._storage[i]
            i //= 2

    def extraer_maximo(self):
        """Extrae la raíz máxima y reordena hacia abajo (sink): O(log n)."""
        if len(self._storage) <= 1:
            raise IndexError("Heap vacío")
        maximo = self._storage
        ultimo = self._storage.pop()
        if len(self._storage) > 1:
            self._storage = ultimo
            self._hundir(1)
        return maximo

    def _hundir(self, i):
        n = len(self._storage) - 1
        while 2 * i <= n:
            hijo = 2 * i
            if hijo < n and self._storage[hijo + 1] > self._storage[hijo]:
                hijo += 1
            if self._storage[i] >= self._storage[hijo]:
                break
            self._storage[i], self._storage[hijo] = self._storage[hijo], self._storage[i]
            i = hijo

heap = MaxHeapArray()
for num in:
    heap.insertar(num)

print("Arreglo interno del Max-Heap:", heap._storage[1:])
print("Máximo extraído (raíz):", heap.extraer_maximo())
print("Arreglo tras reordenar (sink):", heap._storage[1:])
```
</details>


<center>
<figure>
![](img/array_ejemplo_avanzado.png)
<figcaption></figcaption>
</figure>
</center>

### Resumen Comparativo

| Ejemplo | Patrón sobre el Arreglo | Complejidad Temporal | Uso Principal |
| :--- | :--- | :---: | :--- |
| **1. Acceso e inserción final** | Indexación directa / `append` | $O(1)$ | Acceso aleatorio y colecciones secuenciales. |
| **2. Búsqueda Binaria** | División del rango (`lo`, `mid`, `hi`) | $O(\log_2 n)$ | Búsqueda rápida en arreglos ordenados. |
| **3. Cola Circular** | Punteros con módulo `% C` | $O(1)$ amortizado | Colas FIFO y buffers sin desplazamientos. |
| **4. Max-Heap en Arreglo** | Aritmética padre-hijo ($2i$, $2i+1$) | $O(\log_2 n)$ | Colas de prioridad y Heap Sort ($O(n \log n)$). |
