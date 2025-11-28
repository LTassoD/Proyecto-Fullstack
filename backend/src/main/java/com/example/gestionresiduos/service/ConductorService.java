package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.Conductor;
import com.example.gestionresiduos.repository.ConductorRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ConductorService {
    private final ConductorRepository repository;

    public ConductorService(ConductorRepository repository) {
        this.repository = repository;
    }

    public List<Conductor> list() { return repository.findAll(); }

    public Conductor get(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Conductor no encontrado"));
    }

    public Conductor create(Conductor c) {
        c.setId(null);
        return repository.save(c);
    }

    public Conductor update(Long id, Conductor payload) {
        Conductor c = get(id);
        c.setNombre(payload.getNombre());
        c.setRut(payload.getRut());
        c.setLicencia(payload.getLicencia());
        c.setAcreditaciones(payload.getAcreditaciones());
        return repository.save(c);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) throw new ResourceNotFoundException("Conductor no encontrado");
        repository.deleteById(id);
    }
}
