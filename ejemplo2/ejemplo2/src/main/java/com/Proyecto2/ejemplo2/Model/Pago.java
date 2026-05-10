/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.Proyecto2.ejemplo2.Model;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Data;

/**
 *
 * @author diana
 */
@Entity
@Data
public class Pago {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column (name ="id_factura")
    private Long Idfactura;
    @Column(name ="numero_ingreso",nullable=false)
    private Long Ingreso;
    @Column(name ="Valor",nullable=false)
    //BidDecimal siempre para dinero
    private BigDecimal Valor;
    @Column(name ="fecha_pago", nullable=false)
    private LocalDateTime Fechapago;
    @Column(name ="metodo_pago", nullable=false,length = 10)
    private String Metodo;
}
