package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.Camion;
import com.example.gestionresiduos.repository.CamionRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class CamionService {
    private final CamionRepository repository;

    public CamionService(CamionRepository repository) {
        this.repository = repository;
    }

    public List<Camion> list() { return repository.findAll(); }

    public Camion get(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Camión no encontrado"));
    }

    public Camion create(Camion c) {
        c.setId(null);
        return repository.save(c);
    }

    public Camion update(Long id, Camion payload) {
        Camion c = get(id);
        c.setPatente(payload.getPatente());
        c.setTipoCamion(payload.getTipoCamion());
        c.setVencimientoRevision(payload.getVencimientoRevision());
        return repository.save(c);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) throw new ResourceNotFoundException("Camión no encontrado");
        repository.deleteById(id);
    }
}
