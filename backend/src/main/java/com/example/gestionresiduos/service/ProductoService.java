package com.example.gestionresiduos.service;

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

    public Producto create(Producto p) {
        return repository.save(p);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
