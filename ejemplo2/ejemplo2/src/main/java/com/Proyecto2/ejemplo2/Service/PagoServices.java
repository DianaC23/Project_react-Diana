/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.Proyecto2.ejemplo2.Service;

import com.Proyecto2.ejemplo2.Model.Pago;

/**
 *
 * @author diana
 */
public interface PagoServices {
    Pago newPagos (Pago newPago);
    Iterable<Pago> getAll();
    Pago modifyPagos (Pago pago);
    Boolean deletePagos (Long Idfactura);
}
