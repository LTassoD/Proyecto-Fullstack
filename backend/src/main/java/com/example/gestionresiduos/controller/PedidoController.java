package com.example.gestionresiduos.controller;

import com.example.gestionresiduos.model.Pedido;
import com.example.gestionresiduos.model.PedidoEstado;
import com.example.gestionresiduos.service.PedidoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin
@Tag(name = "Pedidos")
public class PedidoController {

    private final PedidoService service;

    public PedidoController(PedidoService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Lista pedidos")
    public List<Pedido> list() {
        return service.list();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtiene un pedido por id")
    public ResponseEntity<Pedido> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','EJECUTIVO','COORDINADOR')")
    @Operation(summary = "Crea un pedido")
    public ResponseEntity<Pedido> create(@Valid @RequestBody Pedido pedido) {
        return ResponseEntity.ok(service.create(pedido));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','EJECUTIVO','COORDINADOR')")
    @Operation(summary = "Actualiza pedido completo")
    public ResponseEntity<Pedido> update(@PathVariable Long id, @Valid @RequestBody Pedido pedido) {
        return ResponseEntity.ok(service.update(id, pedido));
    }

    @PatchMapping("/{id}/estado")
    @PreAuthorize("hasAnyRole('ADMIN','COORDINADOR')")
    @Operation(summary = "Actualiza solo el estado del pedido")
    public ResponseEntity<Pedido> updateEstado(@PathVariable Long id, @RequestParam PedidoEstado estado) {
        return ResponseEntity.ok(service.updateEstado(id, estado));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','COORDINADOR')")
    @Operation(summary = "Elimina un pedido")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
