package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.Cliente;
import com.example.gestionresiduos.model.OrdenEstado;
import com.example.gestionresiduos.model.OrdenServicio;
import com.example.gestionresiduos.repository.ClienteRepository;
import com.example.gestionresiduos.repository.OrdenServicioRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class OrdenServicioService {
    private final OrdenServicioRepository repository;
    private final ClienteRepository clienteRepository;

    public OrdenServicioService(OrdenServicioRepository repository, ClienteRepository clienteRepository) {
        this.repository = repository;
        this.clienteRepository = clienteRepository;
    }

    public List<OrdenServicio> list() {
        return repository.findAll();
    }

    public List<OrdenServicio> listByEstado(OrdenEstado estado) {
        return repository.findByEstado(estado);
    }

    public OrdenServicio get(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Orden no encontrada"));
    }

    public OrdenServicio create(OrdenServicio orden, Long clienteId) {
        if (clienteId != null) {
            Cliente cliente = clienteRepository.findById(clienteId)
                    .orElseThrow(() -> new ResourceNotFoundException("Cliente no encontrado"));
            orden.setCliente(cliente);
        }
        orden.setId(null);
        return repository.save(orden);
    }

    public OrdenServicio updateEstado(Long id, OrdenEstado estado) {
        OrdenServicio orden = get(id);
        orden.setEstado(estado);
        return repository.save(orden);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) throw new ResourceNotFoundException("Orden no encontrada");
        repository.deleteById(id);
    }
}
