package com.example.gestionresiduos.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

@Entity
@Table(name = "camiones")
public class Camion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "La patente es obligatoria")
    private String patente;

    private String tipoCamion;
    private LocalDate vencimientoRevision;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getPatente() { return patente; }
    public void setPatente(String patente) { this.patente = patente; }
    public String getTipoCamion() { return tipoCamion; }
    public void setTipoCamion(String tipoCamion) { this.tipoCamion = tipoCamion; }
    public LocalDate getVencimientoRevision() { return vencimientoRevision; }
    public void setVencimientoRevision(LocalDate vencimientoRevision) { this.vencimientoRevision = vencimientoRevision; }
}
