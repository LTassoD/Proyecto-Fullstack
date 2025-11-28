package com.example.gestionresiduos.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity
@Table(name = "ordenes_servicio")
public class OrdenServicio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Cliente cliente;

    @NotBlank(message = "La dirección de retiro es obligatoria")
    private String direccionRetiro;

    @NotNull(message = "La fecha de retiro es obligatoria")
    private LocalDate fechaRetiro;

    @NotBlank(message = "El tipo de retiro es obligatorio")
    private String tipoRetiro;

    @NotBlank(message = "El tipo de vehículo es obligatorio")
    private String tipoVehiculo;

    private String clienteDisposicion;
    private String direccionDisposicion;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrdenEstado estado = OrdenEstado.CREADA;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Cliente getCliente() { return cliente; }
    public void setCliente(Cliente cliente) { this.cliente = cliente; }
    public String getDireccionRetiro() { return direccionRetiro; }
    public void setDireccionRetiro(String direccionRetiro) { this.direccionRetiro = direccionRetiro; }
    public LocalDate getFechaRetiro() { return fechaRetiro; }
    public void setFechaRetiro(LocalDate fechaRetiro) { this.fechaRetiro = fechaRetiro; }
    public String getTipoRetiro() { return tipoRetiro; }
    public void setTipoRetiro(String tipoRetiro) { this.tipoRetiro = tipoRetiro; }
    public String getTipoVehiculo() { return tipoVehiculo; }
    public void setTipoVehiculo(String tipoVehiculo) { this.tipoVehiculo = tipoVehiculo; }
    public String getClienteDisposicion() { return clienteDisposicion; }
    public void setClienteDisposicion(String clienteDisposicion) { this.clienteDisposicion = clienteDisposicion; }
    public String getDireccionDisposicion() { return direccionDisposicion; }
    public void setDireccionDisposicion(String direccionDisposicion) { this.direccionDisposicion = direccionDisposicion; }
    public OrdenEstado getEstado() { return estado; }
    public void setEstado(OrdenEstado estado) { this.estado = estado; }
}
