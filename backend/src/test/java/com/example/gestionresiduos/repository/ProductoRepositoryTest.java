package com.example.gestionresiduos.repository;

import com.example.gestionresiduos.model.Producto;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test") // Usa la configuración H2 en memoria definida en application-test.properties
class ProductoRepositoryTest {

    @Autowired
    private ProductoRepository repository;

    @Test
    @DisplayName("Guarda y recupera un producto usando H2 en memoria")
    void saveAndFindByIdShouldPersistUsingH2() {
        Producto producto = new Producto();
        producto.setNombre("Compostera");
        producto.setDescripcion("Modelo de prueba");
        producto.setPrecio(42.5);

        Producto saved = repository.save(producto);
        assertThat(saved.getId()).isNotNull();

        Producto found = repository.findById(saved.getId()).orElseThrow();
        assertThat(found.getNombre()).isEqualTo("Compostera");
        assertThat(found.getPrecio()).isEqualTo(42.5);
    }
}
