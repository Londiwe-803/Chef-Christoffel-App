import React, { createContext, useContext, useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dish, Menu, StoreContextType } from '../types';
import { COLORS } from '../utils/colors';
import { STORAGE_KEY, PLACEHOLDER_IMAGES } from '../utils/constants';

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);

  // Load from AsyncStorage
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setDishes(parsed.dishes || []);
          setMenus(parsed.menus || []);
        } else {
          // Enhanced sample data with more items
          const sample: Dish[] = [
            // Starters
            {
              id: '1',
              name: 'Tomato Bruschetta',
              description: 'Toasted artisan bread with fresh tomatoes, basil, and extra virgin olive oil',
              course: 'starter',
              price: 65,
              image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '2',
              name: 'Beef Carpaccio',
              description: 'Thinly sliced prime beef with arugula, parmesan, and truffle oil',
              course: 'starter',
              price: 95,
              image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '3',
              name: 'Seared Scallops',
              description: 'Perfectly seared scallops with cauliflower purée and crispy pancetta',
              course: 'starter',
              price: 120,
              image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },

            // Mains
            {
              id: '4',
              name: 'Steak au Poivre',
              description: 'Pepper-crusted sirloin with cognac cream sauce and seasonal vegetables',
              course: 'main',
              price: 220,
              image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '5',
              name: 'Herb Crusted Lamb',
              description: 'Rack of lamb with rosemary crust, mint jus, and roasted potatoes',
              course: 'main',
              price: 245,
              image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '6',
              name: 'Pan-Seared Salmon',
              description: 'Atlantic salmon with lemon butter sauce and asparagus',
              course: 'main',
              price: 185,
              image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '7',
              name: 'Wild Mushroom Risotto',
              description: 'Arborio rice with seasonal wild mushrooms and parmesan',
              course: 'main',
              price: 145,
              image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },

            // Desserts
            {
              id: '8',
              name: 'Crème Brûlée',
              description: 'Classic vanilla custard with caramelised sugar top and fresh berries',
              course: 'dessert',
              price: 85,
              image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '9',
              name: 'Chocolate Lava Cake',
              description: 'Warm chocolate cake with molten center and vanilla ice cream',
              course: 'dessert',
              price: 75,
              image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '10',
              name: 'Tiramisu',
              description: 'Traditional Italian dessert with mascarpone and espresso',
              course: 'dessert',
              price: 70,
              image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },

            // Drinks
            {
              id: '11',
              name: 'South African Chenin Blanc',
              description: 'Crisp white wine with notes of citrus and tropical fruits',
              course: 'drink',
              price: 180,
              image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '12',
              name: 'Craft Gin & Tonic',
              description: 'Premium local gin with fever-tree tonic and botanicals',
              course: 'drink',
              price: 95,
              image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '13',
              name: 'Espresso Martini',
              description: 'Vodka, fresh espresso, and coffee liqueur',
              course: 'drink',
              price: 110,
              image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '14',
              name: 'Fresh Orange Juice',
              description: 'Freshly squeezed orange juice, served chilled',
              course: 'drink',
              price: 45,
              image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },

            // Additional Starters
            {
              id: '15',
              name: 'Caesar Salad',
              description: 'Crisp romaine lettuce with parmesan, croutons, and classic Caesar dressing',
              course: 'starter',
              price: 70,
              image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '16',
              name: 'Shrimp Cocktail',
              description: 'Chilled jumbo shrimp with cocktail sauce and lemon wedges',
              course: 'starter',
              price: 85,
              image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '17',
              name: 'Stuffed Mushrooms',
              description: 'Button mushrooms stuffed with cheese, herbs, and breadcrumbs',
              course: 'starter',
              price: 75,
              image: 'https://images.unsplash.com/photo-1541599468348-e96984315621?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '18',
              name: 'Charcuterie Board',
              description: 'Selection of cured meats, cheeses, and artisanal breads',
              course: 'starter',
              price: 120,
              image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },

            // Additional Mains
            {
              id: '19',
              name: 'Grilled Chicken Supreme',
              description: 'Herb-marinated chicken breast with roasted vegetables and garlic mash',
              course: 'main',
              price: 160,
              image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '20',
              name: 'Vegetarian Risotto',
              description: 'Creamy Arborio rice with seasonal vegetables and truffle oil',
              course: 'main',
              price: 135,
              image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '21',
              name: 'Seafood Paella',
              description: 'Spanish rice dish with mussels, shrimp, and saffron',
              course: 'main',
              price: 200,
              image: 'https://images.unsplash.com/photo-1532636875304-0c89119d9b4d?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '22',
              name: 'Beef Wellington',
              description: 'Tender beef fillet wrapped in puff pastry with mushroom duxelles',
              course: 'main',
              price: 280,
              image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },

            // Additional Desserts
            {
              id: '23',
              name: 'Panna Cotta',
              description: 'Silky vanilla custard with berry compote and pistachios',
              course: 'dessert',
              price: 80,
              image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '24',
              name: 'Apple Pie',
              description: 'Classic apple pie with cinnamon and vanilla ice cream',
              course: 'dessert',
              price: 65,
              image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '25',
              name: 'New York Cheesecake',
              description: 'Rich and creamy cheesecake with graham cracker crust',
              course: 'dessert',
              price: 90,
              image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },

            // Additional Drinks (Cocktail Menu)
            {
              id: '26',
              name: 'Classic Margarita',
              description: 'Tequila, lime juice, and triple sec with salt rim',
              course: 'drink',
              price: 110,
              image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '27',
              name: 'Old Fashioned',
              description: 'Bourbon, bitters, sugar, and orange peel',
              course: 'drink',
              price: 125,
              image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '28',
              name: 'Cosmopolitan',
              description: 'Vodka, cranberry juice, lime, and triple sec',
              course: 'drink',
              price: 115,
              image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '29',
              name: 'Mojito',
              description: 'Rum, mint, lime, sugar, and soda water',
              course: 'drink',
              price: 105,
              image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '30',
              name: 'Negroni',
              description: 'Gin, Campari, and sweet vermouth',
              course: 'drink',
              price: 120,
              image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '31',
              name: 'Whiskey Sour',
              description: 'Whiskey, lemon juice, and simple syrup',
              course: 'drink',
              price: 115,
              image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '32',
              name: 'Piña Colada',
              description: 'Rum, pineapple juice, and coconut cream',
              course: 'drink',
              price: 130,
              image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '33',
              name: 'Bloody Mary',
              description: 'Vodka, tomato juice, Worcestershire, and spices',
              course: 'drink',
              price: 100,
              image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            },
            {
              id: '34',
              name: 'Sparkling Mineral Water',
              description: 'Premium sparkling mineral water with lemon slice',
              course: 'drink',
              price: 35,
              image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop',
              available: true,
              createdAt: Date.now()
            }
          ];
          setDishes(sample);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ dishes: sample, menus: [] }));
        }
      } catch (e) {
        console.warn('Failed to load storage', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = async (dishesToSave = dishes, menusToSave = menus) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ dishes: dishesToSave, menus: menusToSave }));
    } catch (e) {
      console.warn('Persist failed', e);
    }
  };

  const addDish = async (d: Dish) => {
    const next = [d, ...dishes];
    setDishes(next);
    await persist(next, menus);
  };

  const updateDish = async (d: Dish) => {
    const next = dishes.map((x) => (x.id === d.id ? { ...x, ...d, updatedAt: Date.now() } : x));
    setDishes(next);
    await persist(next, menus);
  };

  const removeDish = async (id: string) => {
    const next = dishes.filter((x) => x.id !== id);
    setDishes(next);
    await persist(next, menus);
  };

  const publishMenu = async (date: string, itemIds: string[]) => {
    const newMenu: Menu = { id: `${Date.now()}`, date, itemIds };
    const nextMenus = [newMenu, ...menus];
    setMenus(nextMenus);
    await persist(dishes, nextMenus);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={{ marginTop: 16, color: COLORS.text }}>Loading Christoffel Menu...</Text>
      </View>
    );
  }

  return (
    <StoreContext.Provider value={{ dishes, menus, addDish, updateDish, removeDish, publishMenu }}>
      {children}
    </StoreContext.Provider>
  );
};
