package com.example.gestionresiduos.repository;

import com.example.gestionresiduos.model.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PedidoRepository extends JpaRepository<Pedido, Long> { }
