import { RedirectFunction } from "@angular/router";

export class ComponentRoutes {
  constructor() {
    console.log('ComponentRoutes constructor called');
  }
  static readonly DASHBOARD = 'dashboard';
  // static readonly USERAUTH = 'login';
  static AUTH = 'auth'
  static readonly LOGIN = 'login';
  static readonly LOGOUT = 'logout';
  static readonly REGISTRATION = 'registration';
  static readonly DELIVERY_PARTNER_REGISTRATION="DeliveryPartnerRegistration";
  static readonly FORGOTPASSWORD = 'forgot-password';
  static readonly VERIFYOTP = 'verify-otp';
  static readonly NEWPASSWORD = 'new-password';
  static readonly HOME = '';
  static readonly VERIFYEMAIL = 'verify-email';
  // static readonly DASHBOARD_HOME = 'dashboard-home';

 

  static readonly USER = 'user';
  static readonly SHOPLIST = 'list';
  static readonly DELETEDSHOPLIST = 'deletedShopList';
  static readonly USERADD = 'add';
  static readonly USERDETAILS = 'user-details';

 static readonly USERPINFO ="info";
  static readonly USERPROFILE ="profile";

  static readonly DELIVERYPERSON = 'deliveryPerson';
  static readonly DELIVERYPERSONLIST = 'list';
  static readonly DELIVERYPERSONADD = 'add';
  static readonly DELETEDDELIVERYPERSONLIST= 'deletedDeliveryPersonList';
  static readonly DELIVERYPERSONDETAILS= 'deliveryPerson-details';

  static readonly CATEGORIES = 'categories';
  static readonly CATEGORIESLIST = 'list';
  static readonly CATEGORIESDETAIL = 'categories-detail';
  static readonly CATEGORIESADD =  'create-category';
  static readonly EDITCATEGORY = 'edit-category';

  static readonly PRODUCT = 'product';
  static readonly PRODUCTLIST = 'list';
  static readonly PRODUCTDETAILS = 'product-details';
  static readonly PRODUCTADD = 'add-product';
  static readonly  UPDATEPRODUCT= 'update-product';
  static readonly  PRODUCTLISTFORSHOP= 'product-list';
  static readonly  VIEWPRODUCT ='view-product'
  static readonly SEARCHPRODUCT = 'search-product';

  static readonly ORDER = 'order';
  static readonly ORDERLIST = 'list';
  static readonly ORDERDETAILS = 'order-details';
   static readonly  DELIVERYPERSONORDERLIST = 'deliveryPersonOrderList';

  static readonly  CART = 'cart';
  static readonly  VIEWCART = 'view-cart';
  static readonly CHECKOUT = 'checkout';


  static readonly CUSTOMER = 'customer';
  static readonly CUSTOMERLIST = 'list';
  static readonly CUSTOMERADD = 'add';

  static readonly VENDOR = 'vendor';
  static readonly VENDORLIST = 'list';
  static readonly VENDORADD = 'add';

  static readonly MANAGEROLE = 'managerole';
  static readonly MANAGEROLELIST = 'list';
  static readonly MANAGEROLEADD = 'add';

  static readonly SERVICECATEGORY = 'serviceCategory';
  static readonly SERVICECATEGORYLIST = 'list';
  static readonly SERVICECATEGORYADD = 'add';

  static readonly BOOKING = 'booking';
  static readonly BOOKINGLIST = 'list';
  static readonly BOOKINGADD = 'add';

   static readonly MY_ORDERS  =  'my-orders'
  static readonly PROFILE = 'profile';

  // base routes 
  static LOGIN_BASE_ROUTES = `/${this.AUTH}/${this.LOGIN}`;
  static VERIFY_OTP_BASE_ROUTES = `/${this.AUTH}/${this.VERIFYOTP}`;
  static REGISTRATION_BASE_ROUTES = `/${this.AUTH}/${this.REGISTRATION}`; 
  static DELIVERY_PARTNER_REGISTRATION_BASE_ROUTES = `/${this.AUTH}/${this.DELIVERY_PARTNER_REGISTRATION}`;
  static VERIFY_EMAIL_BASE_ROUTES = `/${this.AUTH}/${this.VERIFYEMAIL}`;
  static FORGOT_PASSWORD_BASE_ROUTES = `/${this.AUTH}/${this.FORGOTPASSWORD}`;
 
  static USER_LIST_BASE_ROUTES = `/${this.USER}/${this.SHOPLIST}`;
  static USER_DETAILS_BASE_ROUTES = `/${this.USER}/${this.USERDETAILS}`;
 
  static DELIVERYPERSONDETAILS_BASE_ROUTES = `/${this.DELIVERYPERSON}/${this.DELIVERYPERSONDETAILS}`;
  static DELETED_SHOP_LIST_BASE_ROUTES = `/${this.USER}/${this.DELETEDSHOPLIST}`;
  static DELIVERY_PERSON_LIST_BASE_ROUTES = `/${this.DELIVERYPERSON}/${this.DELIVERYPERSONLIST}`;
  
  static CATEGORIES_LIST_BASE_ROUTES = `/${this.CATEGORIES}/${this.CATEGORIESLIST}`;
  static CATEGORIES_DETAIL_BASE_ROUTES = `/${this.CATEGORIES}/${this.CATEGORIESDETAIL}`;
  static CREATE_CATEGORY_BASE_ROUTES = `/${this.CATEGORIES}/${this.CATEGORIESADD}`;
  static UPDATE_CATEGORY_BASE_ROUTES = `/${this.CATEGORIES}/${this.EDITCATEGORY}`;
 
  static PRODUCT_LIST_BASE_ROUTES =`/${this.PRODUCT}/${this.PRODUCTLIST}`;
  static PRODUCT_DETAIL_BASE_ROUTES= `/${this.PRODUCT}/${this.PRODUCTDETAILS}`;
  static CREATE_PRODUCT_BASE_ROUTES= `/${this.PRODUCT}/${this.PRODUCTADD}`;
  static  UPDATE_PRODUCT_BASE_ROUTES = `/${this.PRODUCT}/${this.UPDATEPRODUCT}`;
  static  SHOP_PRODUCT_LIST_BASE_ROUTES = `/${this.PRODUCT}/${this.PRODUCTLISTFORSHOP}`;
  static VIEW_PRODUCT_LIST_BASE_ROUTES =`/${this.PRODUCT}/${this.VIEWPRODUCT}`;
  static SEARCH_PRODUCT_BASE_ROUTES =`/${this.PRODUCT}/${this.SEARCHPRODUCT}`;

  static ORDER_LIST_BASE_ROUTES= `/${this.ORDER}/${this.ORDERLIST}`;
  static ORDER_DETAIL_BASE_ROUTES= `/${this.ORDER}/${this.ORDERDETAILS}`;
  static USER_PROFILE_BASE_ROUTES= `/${this.USERPINFO}/${this.USERPROFILE}`;
  static DELIVERY_PARTNER_ORDER_LIST_BASE_ROUTES =`/${this.ORDER}/${this.DELIVERYPERSONORDERLIST}`; 
  static VIEW_CART_BASE_ROUTES= `/${this.CART}/${this.VIEWCART}`;
   static CHECK_OUT_BASE_ROUTES = `/${this.CART}/${this.CHECKOUT}`;
   static MY_ORDERS_BASE_ROUTES = `/${this.ORDER}/${this.MY_ORDERS}`;

  }