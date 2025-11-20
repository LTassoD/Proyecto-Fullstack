package com.example.gestionresiduos.repository;

import com.example.gestionresiduos.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoRepository extends JpaRepository<Producto, Long> { }
