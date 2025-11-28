package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.Producto;
import com.example.gestionresiduos.repository.ProductoRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ProductoService {
    private final ProductoRepository repository;

    public ProductoService(ProductoRepository repository) {
        this.repository = repository;
    }

    public List<Producto> list() {
        return repository.findAll();
    }

    public Producto findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));
    }

    public Producto create(Producto p) {
        validate(p);
        p.setId(null);
        return repository.save(p);
    }

    public Producto update(Long id, Producto payload) {
        Producto current = findById(id);
        current.setNombre(payload.getNombre());
        current.setDescripcion(payload.getDescripcion());
        current.setPrecio(payload.getPrecio());
        validate(current);
        return repository.save(current);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Producto no encontrado");
        }
        repository.deleteById(id);
    }

    private void validate(Producto p) {
        if (p.getNombre() == null || p.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre es obligatorio");
        }
        if (p.getPrecio() == null || p.getPrecio() < 0) {
            throw new IllegalArgumentException("El precio debe ser positivo");
        }
    }
}
