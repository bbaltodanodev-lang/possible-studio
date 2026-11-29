// Corre antes de que React hidrate la página (convención de Next.js).
//
// El traductor de Google (y otros) cambia cada nodo de texto por <font>…</font>. React sigue
// guardando el nodo original y, al quitar o insertar algo junto a él, el navegador lanza
// "NotFoundError: Failed to execute 'removeChild'/'insertBefore'" y la página se cae.
// Parche conocido de https://github.com/facebook/react/issues/11538: solo cubre ese caso
// (el nodo ya no es hijo de este padre), avisa con console.warn y deja pasar cualquier otro error.
if (typeof window !== "undefined" && typeof Node === "function" && Node.prototype) {
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      console.warn("[traductor] removeChild: el nodo ya no está en este padre (probablemente lo cambió un traductor).", child, this);
      return child;
    }
    return removeChild.call(this, child) as T;
  };

  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, reference: Node | null): T {
    if (reference && reference.parentNode !== this) {
      console.warn("[traductor] insertBefore: la referencia ya no está en este padre (probablemente la cambió un traductor).", reference, this);
      // Se agrega al final para que el contenido nuevo se vea igual.
      return insertBefore.call(this, node, null) as T;
    }
    return insertBefore.call(this, node, reference) as T;
  };
}
