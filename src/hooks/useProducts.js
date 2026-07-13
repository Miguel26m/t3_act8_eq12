import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export function useProducts() {
  const [searchParams, setSearchParams] = useSearchParams();

  const querySearch = searchParams.get('search') || '';
  const queryCategoria = searchParams.get('categoria') || '';
  const queryPage = parseInt(searchParams.get('page') || '1', 10);
  const queryLimit = parseInt(searchParams.get('limit') || '10', 10);

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [totalRegistros, setTotalRegistros] = useState(0);

  useEffect(() => {
    fetch('https://dummyjson.com/products/category-list')
      .then((res) => res.json())
      .then((data) => setCategorias(data))
      .catch(() => console.error('Error al precargar las categorías'));
  }, []);

  useEffect(() => {
    const fetchDatosAPI = async () => {
      setCargando(true);
      setError(null);
      const skip = (queryPage - 1) * queryLimit;
      let url = `https://dummyjson.com/products?limit=${queryLimit}&skip=${skip}`;

      if (querySearch) {
        url = `https://dummyjson.com/products/search?q=${querySearch}&limit=${queryLimit}&skip=${skip}`;
      } else if (queryCategoria) {
        url = `https://dummyjson.com/products/category/${queryCategoria}?limit=${queryLimit}&skip=${skip}`;
      }

      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Error al conectar con la API');
        const data = await response.json();
        setProductos(data.products || []);
        setTotalRegistros(data.total || 0);
      } catch (err) {
        setError('Ocurrió un error al cargar los datos desde DummyJSON.');
      } finally {
        setCargando(false);
      }
    };
    fetchDatosAPI();
  }, [querySearch, queryCategoria, queryPage, queryLimit]);


  const agregarProducto = async (nuevoItem) => {
    try {
      const response = await fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoItem)
      });
      if (!response.ok) throw new Error();
      const data = await response.json();

      const productoConIdUnico = {
        ...data,
        id: `local-${Date.now()}`,
        thumbnail: nuevoItem.thumbnail
      };

      setProductos((prev) => [productoConIdUnico, ...prev]);
      setTotalRegistros((prev) => prev + 1);
      return true;
    } catch (err) {
      alert('Error al simular la creación en el servidor.');
      return false;
    }
  };

  const editarProducto = async (id, itemActualizado) => {
    try {
      // Si el ID empieza con "local-", no existe en el servidor, actualizamos solo localmente
      if (typeof id === 'string' && id.startsWith('local-')) {
        setProductos((prev) =>
          prev.map((prod) => (prod.id === id ? { ...prod, ...itemActualizado } : prod))
        );
        return true;
      }

      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemActualizado)
      });
      if (!response.ok) throw new Error();
      const data = await response.json();

      setProductos((prev) =>
        prev.map((prod) => (prod.id === id ? { ...prod, ...data } : prod))
      );
      return true;
    } catch (err) {
      alert('Error al simular la edición en el servidor.');
      return false;
    }
  };

  const eliminarProducto = async (id) => {
    try {
      // Si el ID es local, lo removemos directo del useState sin consultar a DummyJSON
      if (typeof id === 'string' && id.startsWith('local-')) {
        setProductos((prev) => prev.filter((prod) => prod.id !== id));
        setTotalRegistros((prev) => prev - 1);
        return true;
      }

      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error();

      setProductos((prev) => prev.filter((prod) => prod.id !== id));
      setTotalRegistros((prev) => prev - 1);
      return true;
    } catch (err) {
      alert('Error al simular la eliminación en el servidor.');
      return false;
    }
  };

  const manejarFiltros = (nuevosParams) => {
    const actual = Object.fromEntries(searchParams.entries());
    setSearchParams({ ...actual, ...nuevosParams, page: '1' });
  };

  const totalPaginas = Math.ceil(totalRegistros / queryLimit);

  const cambiarPagina = (nuevaPagina) => {
    const actual = Object.fromEntries(searchParams.entries());
    setSearchParams({ ...actual, page: nuevaPagina.toString() });
  };

  return {
    productos,
    categorias,
    cargando,
    error,
    querySearch,
    queryCategoria,
    queryPage,
    queryLimit,
    totalPaginas,
    manejarFiltros,
    cambiarPagina,
    agregarProducto,
    editarProducto,
    eliminarProducto
  };
}