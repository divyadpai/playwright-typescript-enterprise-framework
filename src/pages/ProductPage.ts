import {type Page, type Locator} from '@playwright/test'
import { Logger } from '../utils/logger';

export class ProductPage{
    readonly page: Page;
    readonly productsTitle: Locator;
    readonly inventoryItems: Locator;
    readonly cartIcon: Locator;

    constructor(page:Page){
        this.page = page;
        this.productsTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async getProductsCount():Promise<Number>{
        return await this.inventoryItems.count();
    }

    async addProductToCart(productName: string): Promise<void> {
        const product = this.inventoryItems.filter({hasText: productName});
        await product.getByRole('button', {name: 'Add to cart'}).click();
        Logger.info('Add to Cart button clicked for given product');
    }

    async navigateToCart(): Promise<void> {
    await this.cartIcon.click();
    Logger.info('Cart button clicked');
    }
}