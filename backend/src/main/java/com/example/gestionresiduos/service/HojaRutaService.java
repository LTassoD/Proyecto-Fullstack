package com.example.gestionresiduos.service;

import com.example.gestionresiduos.exception.ResourceNotFoundException;
import com.example.gestionresiduos.model.HojaRuta;
import com.example.gestionresiduos.repository.HojaRutaRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class HojaRutaService {
    private final HojaRutaRepository repository;

    public HojaRutaService(HojaRutaRepository repository) {
        this.repository = repository;
    }

    public List<HojaRuta> list() { return repository.findAll(); }

    public HojaRuta get(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Hoja de ruta no encontrada"));
    }

    public HojaRuta create(HojaRuta h) {
        h.setId(null);
        return repository.save(h);
    }

    public HojaRuta update(Long id, HojaRuta payload) {
        HojaRuta h = get(id);
        h.setIdServicio(payload.getIdServicio());
        h.setNombreConductor(payload.getNombreConductor());
        h.setPatenteCamion(payload.getPatenteCamion());
        h.setTipoContenedor(payload.getTipoContenedor());
        h.setNombreCliente(payload.getNombreCliente());
        h.setDireccionCliente(payload.getDireccionCliente());
        h.setTipoRetiro(payload.getTipoRetiro());
        h.setClienteDisposicionFinal(payload.getClienteDisposicionFinal());
        h.setDireccionDisposicionFinal(payload.getDireccionDisposicionFinal());
        return repository.save(h);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) throw new ResourceNotFoundException("Hoja de ruta no encontrada");
        repository.deleteById(id);
    }
}
