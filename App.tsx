import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
} from 'react-native';

import { useEffect, useState } from 'react';

interface Pokemon {
  id: number;
  name: string;
  url: string;
}

interface PokemonDetalle {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
}

function App() {
  const [pokemones, setPokemones] = useState<Pokemon[]>([]);
  const [pokemonDetalle, setPokemonDetalle] = useState<PokemonDetalle | null>(
    null,
  );
  const [modalVisible, setModalVisible] = useState(false);
  const [pagina, setPagina] = useState(1);
  const [offset, setOffset] = useState(0);

  const limite = 10;

  const obtenerPokemones = async (nuevoOffset: number) => {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limite}&offset=${nuevoOffset}`,
      );

      const data = await response.json();

      const pokemonesConId = data.results.map(
        (pokemon: Pokemon, index: number) => ({
          ...pokemon,
          id: nuevoOffset + index + 1,
        }),
      );

      setPokemones(pokemonesConId);
    } catch (error) {
      console.log(error);
    }
  };

  const obtenerDetallePokemon = async (url: string) => {
    try {
      const response = await fetch(url);
      const data = await response.json();

      setPokemonDetalle(data);
      setModalVisible(true);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    obtenerPokemones(offset);
  }, [offset]);

  const siguientePagina = () => {
    setOffset(offset + limite);
    setPagina(pagina + 1);
  };

  const anteriorPagina = () => {
    if (offset > 0) {
      setOffset(offset - limite);
      setPagina(pagina - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>POKENANNY</Text>

      <FlatList
        data={pokemones}
        keyExtractor={pokemon => pokemon.name}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => obtenerDetallePokemon(item.url)}
          >
            <Image
              source={{
                uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${item.id}.png`,
              }}
              style={styles.image}
            />

            <Text style={styles.pokemonName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.pagination}>
        <TouchableOpacity style={styles.pageButton} onPress={anteriorPagina}>
          <Text style={styles.pageButtonText}>Anterior</Text>
        </TouchableOpacity>

        <Text>Página {pagina}</Text>

        <TouchableOpacity style={styles.pageButton} onPress={siguientePagina}>
          <Text style={styles.pageButtonText}>Siguiente</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{pokemonDetalle?.name}</Text>

            <Image
              source={{
                uri: pokemonDetalle?.sprites.front_default,
              }}
              style={styles.modalImage}
            />

            <Text style={styles.modalText}>Peso: {pokemonDetalle?.weight}</Text>
            <Text style={styles.modalText}>
              Altura: {pokemonDetalle?.height}
            </Text>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#721257',
  },

  card: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    marginVertical: 10,
    padding: 16,
    borderRadius: 16,
    elevation: 4,
  },

  image: {
    width: 110,
    height: 110,
  },

  pokemonName: {
    fontSize: 18,
    fontWeight: '600',
    textTransform: 'capitalize',
    marginTop: 8,
    color: '#333',
  },

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginVertical: 16,
  },

  pageButton: {
    backgroundColor: '#c16be3',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },

  pageButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  modalContainer: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalCard: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    elevation: 8,
  },

  modalTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    color: '#2D2D2D',
    marginBottom: 10,
  },

  modalImage: {
    width: 180,
    height: 180,
    marginVertical: 10,
  },

  modalText: {
    fontSize: 18,
    marginVertical: 4,
    color: '#444',
  },

  closeButton: {
    backgroundColor: '#c16be3',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 20,
  },

  closeButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default App;
