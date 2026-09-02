import { supabase } from './supabase-client.js';

/**
 * Fetch all cart items for the logged-in user with product details
 */
export async function getCart(userId) {
  if (!userId) return [];
  
  const { data, error } = await supabase
    .from('cart_items')
    .select(`
      id,
      quantity,
      product:products (
        id,
        title,
        price,
        image_url
      )
    `)
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching cart:', error.message);
    return [];
  }

  // Flatten the payload for easy UI rendering
  return data.map(item => ({
    cart_item_id: item.id,
    id: item.product.id,
    title: item.product.title,
    price: item.product.price,
    image_url: item.product.image_url,
    quantity: item.quantity
  }));
}

/**
 * Add item to cart or increment quantity if already present
 */
export async function addToCart(userId, productId, quantity = 1) {
  if (!userId) {
    alert("Please log in to add items to your cart!");
    window.location.href = 'login.html';
    return;
  }

  // Check if item already exists in user's cart
  const { data: existing } = await supabase
    .from('cart_items')
    .select('id, quantity')
    .eq('user_id', userId)
    .eq('product_id', productId)
    .maybeSingle();

  if (existing) {
    // Update existing quantity
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity: existing.quantity + quantity })
      .eq('id', existing.id);

    if (error) console.error('Error updating cart:', error.message);
  } else {
    // Insert new item
    const { error } = await supabase
      .from('cart_items')
      .insert([{ user_id: userId, product_id: productId, quantity }]);

    if (error) console.error('Error adding to cart:', error.message);
  }
}

/**
 * Update quantity directly or remove if set to 0
 */
export async function updateQuantity(userId, productId, newQuantity) {
  if (newQuantity <= 0) {
    return removeFromCart(userId, productId);
  }

  const { error } = await supabase
    .from('cart_items')
    .update({ quantity: newQuantity })
    .eq('user_id', userId)
    .eq('product_id', productId);

  if (error) console.error('Error updating quantity:', error.message);
}

/**
 * Remove single item from cart
 */
export async function removeFromCart(userId, productId) {
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .eq('user_id', userId)
    .eq('product_id', productId);

  if (error) console.error('Error removing item:', error.message);
}

/**
 * Clear full cart (Call this after successful payment)
 */
export async function clearCart(userId) {
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .eq('user_id', userId);

  if (error) console.error('Error clearing cart:', error.message);
}