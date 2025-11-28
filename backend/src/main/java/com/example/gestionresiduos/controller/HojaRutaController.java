package com.example.gestionresiduos.controller;

import com.example.gestionresiduos.model.HojaRuta;
import com.example.gestionresiduos.service.HojaRutaService;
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
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/hojas-ruta")
@CrossOrigin
@Tag(name = "Hojas de Ruta")
public class HojaRutaController {

    private final HojaRutaService service;

    public HojaRutaController(HojaRutaService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','COORDINADOR')")
    @Operation(summary = "Lista hojas de ruta")
    public ResponseEntity<List<HojaRuta>> list() {
        return ResponseEntity.ok(service.list());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','COORDINADOR')")
    @Operation(summary = "Crea hoja de ruta")
    public ResponseEntity<HojaRuta> create(@Valid @RequestBody HojaRuta h) {
        HojaRuta saved = service.create(h);
        return ResponseEntity.created(URI.create("/api/hojas-ruta/" + saved.getId())).body(saved);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','COORDINADOR')")
    @Operation(summary = "Actualiza hoja de ruta")
    public ResponseEntity<HojaRuta> update(@PathVariable Long id, @Valid @RequestBody HojaRuta h) {
        return ResponseEntity.ok(service.update(id, h));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Elimina hoja de ruta")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
