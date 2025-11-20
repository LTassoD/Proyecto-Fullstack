package com.example.gestionresiduos.service;

import com.example.gestionresiduos.model.Pedido;
import com.example.gestionresiduos.repository.PedidoRepository;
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

    public Pedido create(Pedido p) {
        return repository.save(p);
    }
}
