/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.Proyecto2.ejemplo2.Service;

import com.Proyecto2.ejemplo2.Model.Pago;
import com.Proyecto2.ejemplo2.Repository.PagoRepository;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author diana
 */
@Service
public class PagoServiceimple implements PagoServices {
    @Autowired
    private PagoRepository pagorepository;

    @Override
    public Pago newPagos(Pago newPago) {
        return pagorepository.save(newPago);
    }
    @Override
    public Iterable<Pago> getAll(){
    return this.pagorepository.findAll();
    }

    @Override
    public Pago modifyPagos(Pago pago) {
        Optional<Pago>pagoEncontrado=this.pagorepository.findById(pago.getIdfactura());
        if(pagoEncontrado.get()!=null){
        pagoEncontrado.get().setIdfactura(pago.getIdfactura());
        pagoEncontrado.get().setIngreso(pago.getIngreso());
        pagoEncontrado.get().setFechapago(pago.getFechapago());
        pagoEncontrado.get().setMetodo(pago.getMetodo());
        pagoEncontrado.get().setValor(pago.getValor());
            return this.newPagos(pagoEncontrado.get());  
        }
        return null;
    }

    @Override
    public Boolean deletePagos(Long Idfactura) {
        this.pagorepository.deleteById(Idfactura);
        return true;
    }
}
