/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.Proyecto2.ejemplo2.Controller;

import com.Proyecto2.ejemplo2.Model.Pago;
import com.Proyecto2.ejemplo2.Service.PagoServices;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author diana
 */
@RestController
@RequestMapping("/pago")
public class Pagocontroller {
    @Autowired
    private PagoServices pagoServices;
    //Para crear uno nuevo
    @PostMapping("/nuevo")
    public Pago newPago(@RequestBody Pago pago){
    return this.pagoServices.newPagos(pago);
    }
    //Para mostrar la información de la base de datos
    @GetMapping("/mostrar")
    public Iterable<Pago> getAll(){
    return pagoServices.getAll();
    }
    //Para modificar
    @PostMapping("/modificar")
    public Pago updatePago(@RequestBody Pago pago){
    return this.pagoServices.modifyPagos(pago);
    }
    //Para borrar
    @PostMapping(value="/{id}")
    public Boolean deletePago(@PathVariable(value="id")Long id){
    return this.pagoServices.deletePagos(id);
    }
}
