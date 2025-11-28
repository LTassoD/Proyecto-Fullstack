package com.example.gestionresiduos.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "hojas_ruta")
public class HojaRuta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El id de servicio es obligatorio")
    private String idServicio;

    private String nombreConductor;
    private String patenteCamion;
    private String tipoContenedor;
    private String nombreCliente;
    private String direccionCliente;
    private String tipoRetiro;
    private String clienteDisposicionFinal;
    private String direccionDisposicionFinal;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getIdServicio() { return idServicio; }
    public void setIdServicio(String idServicio) { this.idServicio = idServicio; }
    public String getNombreConductor() { return nombreConductor; }
    public void setNombreConductor(String nombreConductor) { this.nombreConductor = nombreConductor; }
    public String getPatenteCamion() { return patenteCamion; }
    public void setPatenteCamion(String patenteCamion) { this.patenteCamion = patenteCamion; }
    public String getTipoContenedor() { return tipoContenedor; }
    public void setTipoContenedor(String tipoContenedor) { this.tipoContenedor = tipoContenedor; }
    public String getNombreCliente() { return nombreCliente; }
    public void setNombreCliente(String nombreCliente) { this.nombreCliente = nombreCliente; }
    public String getDireccionCliente() { return direccionCliente; }
    public void setDireccionCliente(String direccionCliente) { this.direccionCliente = direccionCliente; }
    public String getTipoRetiro() { return tipoRetiro; }
    public void setTipoRetiro(String tipoRetiro) { this.tipoRetiro = tipoRetiro; }
    public String getClienteDisposicionFinal() { return clienteDisposicionFinal; }
    public void setClienteDisposicionFinal(String clienteDisposicionFinal) { this.clienteDisposicionFinal = clienteDisposicionFinal; }
    public String getDireccionDisposicionFinal() { return direccionDisposicionFinal; }
    public void setDireccionDisposicionFinal(String direccionDisposicionFinal) { this.direccionDisposicionFinal = direccionDisposicionFinal; }
}
