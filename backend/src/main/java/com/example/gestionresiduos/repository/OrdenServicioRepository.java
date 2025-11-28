package com.example.gestionresiduos.repository;

import com.example.gestionresiduos.model.OrdenEstado;
import com.example.gestionresiduos.model.OrdenServicio;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrdenServicioRepository extends JpaRepository<OrdenServicio, Long> {
    List<OrdenServicio> findByEstado(OrdenEstado estado);
}
