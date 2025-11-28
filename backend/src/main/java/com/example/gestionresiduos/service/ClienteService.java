package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.Cliente;
import com.example.gestionresiduos.repository.ClienteRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ClienteService {
    private final ClienteRepository repository;

    public ClienteService(ClienteRepository repository) {
        this.repository = repository;
    }

    public List<Cliente> list() {
        return repository.findAll();
    }

    public Cliente get(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente no encontrado"));
    }

    public Cliente create(Cliente cliente) {
        if (repository.existsByRut(cliente.getRut())) {
            throw new IllegalArgumentException("El RUT ya está registrado");
        }
        return repository.save(cliente);
    }

    public Cliente update(Long id, Cliente data) {
        Cliente c = get(id);
        if (!c.getRut().equalsIgnoreCase(data.getRut()) && repository.existsByRut(data.getRut())) {
            throw new IllegalArgumentException("El RUT ya está registrado");
        }
        c.setNombre(data.getNombre());
        c.setRut(data.getRut());
        c.setDireccion(data.getDireccion());
        c.setContactoNombre(data.getContactoNombre());
        c.setContactoTelefono(data.getContactoTelefono());
        return repository.save(c);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) throw new ResourceNotFoundException("Cliente no encontrado");
        repository.deleteById(id);
    }
}
