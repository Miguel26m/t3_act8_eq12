<div align="center">

<table style="width:100%; border:none; background-color:transparent;">
  <tr>
    <td style="width:20%; text-align:left; border:none;">
      <img src="img/iz.png" alt="Logo SEP/TecNM" width="120">
    </td>
    <td style="width:60%; text-align:center; border:none;">
      <h2>TECNOLÓGICO NACIONAL DE MÉXICO</h2>
      <h3>INSTITUTO TECNOLÓGICO DE OAXACA</h3>
    </td>
    <td style="width:20%; text-align:right; border:none;">
      <img src="img/de.png" alt="Logo ITO" width="100">
    </td>
  </tr>
</table>

<br>

<p><b>CARRERA:</b></p>
<p>INGENIERÍA EN SISTEMAS COMPUTACIONALES</p>

<br>

<p><b>MATERIA:</b> PROGRAMACIÓN WEB</p>

<br>

<p><b>PRESENTA:</b></p>
<p><b>MACUIXTLE GAYTAN MIGUEL ANGEL</b></p>
<p><b>MEIXUEIRO CRUZ ARTURO DANIEL</b></p>


<br>

<p><b>NOMBRE DEL CATEDRÁTICO:</b> MARTINEZ NIETO ADELINA</p>

<br>

<p><b>ACTIVIDAD:</b> Sistema de Login y Dashboard con Validaciones</p>

<br><br>

</div>

<div align="right">
  <p>14 DE JULIO DEL 2026</p>
</div>

# GASTOMETRO
  <img src="img/logo.png" alt="Logo GASTOMETRO" width="500">
</td>

**GASTOMETRO** es una aplicación web interactiva desarrollada para ayudar a los usuarios a gestionar y llevar un control visual de sus suscripciones a distintas plataformas de streaming y servicios de pago mensual.

---

##  Enlace al Proyecto Desplegado
 **http://66.179.93.253/t3_act8_eq12/**

---

## ⚙️ Integración de API
Para popular nuestra tabla con información de prueba y demostrar el consumo asíncrono de datos, utilizamos la siguiente API pública:

* **Nombre de la API:** DummyJSON
* **Endpoints:** `https://dummyjson.com/auth/login`
* **Implementación:** Usando un `fetch` lo implementamos en el inicio de sesión, realizando una petición POST enviando las credenciales en formato JSON. Si los datos son correctos te permitira entrar a la aplicación.

`https://dummyjson.com/products/category-list`
* **Implementación:** A través del método `fetch`, nuestra aplicación se conecta a este endpoint, recibe una lista de categorías en formato JSON y renderiza estos datos dinámicamente dentro de los componentes de React que conforman nuestra tabla.


---
