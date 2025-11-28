package com.example.gestionresiduos.controller;

import com.example.gestionresiduos.model.OrdenEstado;
import com.example.gestionresiduos.model.OrdenServicio;
import com.example.gestionresiduos.service.OrdenServicioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ordenes")
@CrossOrigin
@Tag(name = "Órdenes de Servicio")
public class OrdenServicioController {
    private final OrdenServicioService service;

    public OrdenServicioController(OrdenServicioService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','EJECUTIVO','COORDINADOR')")
    @Operation(summary = "Lista órdenes (opcional por estado)")
    public ResponseEntity<List<OrdenServicio>> list(@RequestParam(name = "estado", required = false) OrdenEstado estado) {
        if (estado != null) {
            return ResponseEntity.ok(service.listByEstado(estado));
        }
        return ResponseEntity.ok(service.list());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','EJECUTIVO')")
    @Operation(summary = "Crea orden de servicio")
    public ResponseEntity<OrdenServicio> create(@Valid @RequestBody OrdenServicio orden,
                                                @RequestParam(name = "clienteId", required = false) Long clienteId) {
        OrdenServicio saved = service.create(orden, clienteId);
        return ResponseEntity.created(URI.create("/api/ordenes/" + saved.getId())).body(saved);
    }

    @PutMapping("/{id}/estado")
    @PreAuthorize("hasAnyRole('ADMIN','COORDINADOR')")
    @Operation(summary = "Actualiza estado de la orden")
    public ResponseEntity<OrdenServicio> updateEstado(@PathVariable Long id, @RequestParam OrdenEstado estado) {
        return ResponseEntity.ok(service.updateEstado(id, estado));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN')")
    @Operation(summary = "Elimina una orden")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
