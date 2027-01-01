export interface ProductResponse {
    id: number,
    name: string,
    price: number,
    image_url: string,
    category_id: number,
    category_name: string,
    in_stock: boolean,
    is_articulated: boolean,
    is_made_to_order: boolean,
    material: string,
    height_mm: number,
    weight_g: number,
    print_time_hours: number
}
