package com.programacion.web.rest01.rest;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;

import java.io.PrintWriter;
import java.time.LocalDateTime;

@Path("/hola")
public class HolaRest {
    @GET
    public String hola1() {
        return "Hola 1 rest" + LocalDateTime.now();
    }

    @GET
    @Path("/mundo2")
    public String hola2() {
        return "Hola 1 rest" + LocalDateTime.now();
    }

    /**
     * hTTP://localhost:8080/api/hola/mundo3/Juan/Perez
     * @param nombre
     * @param apellido
     * @return
     */
    @GET
    @Path("/mundo3/{nombre}/{apellido}")
    public String hola3(@PathParam("nombre") String nombre, @PathParam("apellido") String apellido) {
        return "Hola 1 rest" + LocalDateTime.now() + " " + nombre + " " + apellido;

    }

    /**
     * hTTP://localhost:8080/api/hola/mundo4?nombre=Juan&apellido=Perez
     * @param nombre
     * @param apellido
     * @return
     */

    @GET
    @Path("/mundo4")
    public String hola4(@QueryParam("nombre") String nombre,
                        @QueryParam("apellido") @DefaultValue("sin apellido") String apellido) {
        return "Hola 1 rest" + LocalDateTime.now() + " " + nombre + " " + apellido;

    }
    @GET
    @Path("/mundo5")
    public void mundo5(
            @Context HttpServletRequest request,
            @Context HttpServletResponse response
    ) throws  Exception{
        String nombre = request.getParameter("nombre");
        String apellido = request.getParameter("apellido");

       response.setStatus(999);
       response.setContentType("text/plain");
       try(PrintWriter out = response.getWriter()) {
           var txt = "Hola 1 rest" + LocalDateTime.now() + " " + nombre + " " + apellido;
              out.write(txt);
              out.flush();
       }
    }
}
