package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.Pedido;
import com.example.gestionresiduos.model.PedidoEstado;
import com.example.gestionresiduos.repository.PedidoRepository;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PedidoService {
    private final PedidoRepository repository;

    public PedidoService(PedidoRepository repository) {
        this.repository = repository;
    }

    public List<Pedido> list() {
        return repository.findAll();
    }

    public Pedido findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido no encontrado"));
    }

    public Pedido create(Pedido p) {
        validate(p);
        p.setId(null);
        if (p.getFecha() == null) p.setFecha(LocalDate.now());
        if (p.getEstado() == null) p.setEstado(PedidoEstado.CREADO);
        return repository.save(p);
    }

    public Pedido update(Long id, Pedido payload) {
        Pedido current = findById(id);
        current.setClienteNombre(payload.getClienteNombre());
        current.setTotal(payload.getTotal());
        current.setFecha(payload.getFecha() != null ? payload.getFecha() : current.getFecha());
        current.setEstado(payload.getEstado() != null ? payload.getEstado() : current.getEstado());
        validate(current);
        return repository.save(current);
    }

    public Pedido updateEstado(Long id, PedidoEstado estado) {
        Pedido current = findById(id);
        current.setEstado(estado);
        return repository.save(current);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Pedido no encontrado");
        }
        repository.deleteById(id);
    }

    private void validate(Pedido p) {
        if (p.getClienteNombre() == null || p.getClienteNombre().isBlank()) {
            throw new IllegalArgumentException("El cliente es obligatorio");
        }
        if (p.getTotal() == null || p.getTotal() <= 0) {
            throw new IllegalArgumentException("El total debe ser mayor a cero");
        }
    }
}
