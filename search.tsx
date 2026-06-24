import { Feather } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';


interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  genre: string;
  thumbnail: string;
}


const MOVIES_DATA: Movie[] = [
    {
      id: '1',
      title:  'The Dark Knight Hey!',
      year: 2008,
      rating: 9.0,
      genre: 'Action',
      thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxsc3y8f6axKrxHKlFnRaVaByZd9GxgIxdvmurQxJtrby1y05lW1SG0mOnNpwTq90m_pAIjw&s=10',
    },
    {
    id: '2',
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: 'Sci-Fi',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC0J0IKeAxdnCKSdAUNTmHmuwdQGrLCcdXHM3TqrXK_jjhFSw0WiYa8dpb4YXufJ4dYTtbQw&s=10',
    },
    {
    id: '3',
    title: 'Interstellar',
    year: 2014,
    rating: 8.6,
    genre: 'Sci-Fi',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwLxpRYgsPOliVFNFWURt16sM3GS0boxruFvrsOCGPVJDyzefdlol78fgU9J9icT0Vw2os&s=10',
    },
    {
    id: '4',
    title: 'The Matrix',
    year: 1999,
    rating: 8.7,
    genre: 'Action',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCWXVvfvZR3oe7PCMM0exwV0dObOTKvLfSM-bjvKpQ1VegKXuCtq6aBrxqbIgUNxMbfavy&s=10',
    },
    {
    id: '5',
    title: 'Pulp Fiction',
    year: 1994,
    rating: 8.9,
    genre: 'Crime',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV-4vNPSJxr8UAWAI0TNgbMl2g97q9GMT92Q0-yTU7S0yk5Mev5Z4lr4_MXPFI9eQPg-2y&s=10',
    },
    {
    id: '6',
    title: 'The Conjuring 2',
    year: 2024,
    rating: 9.2,
    genre: 'Horror',
    thumbnail: 'data:image/jpeg;base64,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',
    },
    {
    id: '7',
    title: 'The GodFather',
    year: 2024,
    rating: 5.3,
    genre: 'Drama',
    thumbnail:'https://ejazkhancinema.com/wp-content/uploads/2023/09/The-Godfather-best-drama-movies-blog-by-ejaz-khan-cinema.jpeg'
    },
    {
    id: '8',
    title: 'Grown Ups',
    year: 2020,
    rating: 8.3,
    genre: 'Comedy',
    thumbnail:'https://www.thepearlpost.com/wp-content/uploads/2024/04/Screen-Shot-2024-04-26-at-11.09.07-AM-403x600.png'
    },
    {
    id: '9',
    title: 'Me Before You',
    year: 2008,
    rating: 9.7,
    genre: 'Romance',
    thumbnail:'https://alifestylenerd.wordpress.com/wp-content/uploads/2019/02/screenshot_20190214-123522.jpg'
    }
];

const GENRES = ['Action', 'Drama', 'Sci-Fi', 'Crime', 'Comedy', 'Horror', 'Romance', 'Thriller'];


export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>(MOVIES_DATA);

  
  const filterBySearch = (movies: Movie[], query: string) => {
    const trimmed = query.trim().toLowerCase();

    if (!trimmed) return movies;

    return movies.filter((movie) =>
      movie.title.toLowerCase().includes(trimmed)
    );
  };

  const filterByGenre = (movies: Movie[], genre: string | null) => {
    if (!genre) return movies;
    return movies.filter((movie) => movie.genre === genre);
  };



  useEffect(() => {
    let results = MOVIES_DATA;

    results = filterByGenre(results, selectedGenre);
    results = filterBySearch(results, searchQuery);

    setFilteredMovies(results);
  }, [searchQuery, selectedGenre]);


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.headerTitle}>
          <Text style={styles.headerTitle}>Search</Text>

          <View style={styles.searchInputContainer}>
            <Feather name="search" size={18} color="#999" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search movies..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Searches</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {GENRES.map((genre) => (
            <TouchableOpacity
              key={genre}
              style={styles.chip}
              onPress={() => {
                setSelectedGenre(genre);
                setSearchQuery('');
              }}
            >
              <Text style={styles.chipText}>{genre}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Browse by Genre</Text>
        <View style={styles.genreRow}>
          {GENRES.map((genre) => (
            <TouchableOpacity
              key={genre}
              style={[
                styles.genreButton,
                selectedGenre === genre && styles.genreButtonActive,
              ]}
              onPress={() => {
                setSelectedGenre(genre);
              }}
            >
              <Text style={styles.genreButtonText}>{genre}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>
          {selectedGenre
            ? selectedGenre
            : searchQuery
            ? 'Search Results'
            : 'All Movies'}
        </Text>

        {filteredMovies.length === 0? (
          <Text style={styles.emptyStateText}>
            No movies found. Try another search.
          </Text>
        ) : (
          filteredMovies.map((movie) => (
            <TouchableOpacity
              key={movie.id}
              style={styles.movieCard}
              onPress={() => Alert.alert('Movie', movie.title)}
            >
              <Image
                source={{ uri: movie.thumbnail }}
                style={styles.movieImage}
              />

              <View style={styles.movieInfo}>
                <Text style={styles.movieTitle}>{movie.title}</Text>

                <View style={styles.movieDetails}>
                  <Text style={styles.movieYear}>{movie.year}</Text>
                  <Text style={styles.movieGenre}>{movie.genre}</Text>
                  <Text style={styles.movieRating}>⭐ {movie.rating}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#c9bdbdd2',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 12,
  },
  chip: {
    backgroundColor: '#ff0000b4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  chipText: {
    fontSize: 14,
  },
  genreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genreButton: {
    backgroundColor: '#ff0000b4',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  genreButtonActive: {
    backgroundColor: '#ff0000b4',
  },
  genreButtonText: {
    fontSize: 14,
  },
  movieCard: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  movieImage: {
    width: 80,
    height: 120,
    borderRadius: 8,
  },
  movieInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  movieDetails: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  movieYear: {
    fontSize: 14,
    color: '#ff0000',
  },
  movieGenre: {
    fontSize: 14,
    color: '#ff0000',
  },
  movieRating: {
    fontSize: 14,
  },
  emptyStateText: {
    textAlign: 'center',
    marginTop: 24,
    color: '#ff0000',
  },
});