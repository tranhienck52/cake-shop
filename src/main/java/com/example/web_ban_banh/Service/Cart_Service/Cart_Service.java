package com.example.web_ban_banh.Service.Cart_Service;

import com.example.web_ban_banh.DTO.Cart_DTO.Create.Create_CartDTO;
import com.example.web_ban_banh.DTO.Cart_DTO.Get.Cart_DTO;
import com.example.web_ban_banh.DTO.Cart_DTO.Get.Display_Cart_All_DTO;
import com.example.web_ban_banh.DTO.Cart_DTO.Get.Display_Cart_DTO;
import com.example.web_ban_banh.DTO.Cart_Details_DTO.Get.Cart_DetailsDTO;
import com.example.web_ban_banh.Entity.*;
import com.example.web_ban_banh.Exception.BadRequestEx_400.BadRequestExceptionCustom;
import com.example.web_ban_banh.Exception.NotFoundEx_404.NotFoundExceptionCustom;
import com.example.web_ban_banh.Repository.Cart.Cart_RepoIn;
import com.example.web_ban_banh.Repository.Cart_details.Cart_details_RepoIn;
import com.example.web_ban_banh.Repository.Product.Product_RepoIn;
import com.example.web_ban_banh.Repository.Product_size.Product_size_RepoIn;
import com.example.web_ban_banh.Repository.User.User_RepoIn;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class Cart_Service implements Cart_ServiceIn {
    private Cart_RepoIn cartRepo;
    private Cart_details_RepoIn cartDetailRepo;
    private Product_RepoIn productRepo;
    private Product_size_RepoIn productSizeRepo;
    private User_RepoIn userRepo;
    private ModelMapper modelMapper;

    @Autowired
    public Cart_Service(Cart_RepoIn cartRepo, Cart_details_RepoIn cartDetailRepo, Product_RepoIn productRepo, Product_size_RepoIn productSizeRepo, User_RepoIn userRepo, ModelMapper modelMapper) {
        this.cartRepo = cartRepo;
        this.cartDetailRepo = cartDetailRepo;
        this.productRepo = productRepo;
        this.productSizeRepo = productSizeRepo;
        this.userRepo = userRepo;
        this.modelMapper = modelMapper;
    }

    @Transactional
    @Override
    public Cart_DTO addItem(int userId, Create_CartDTO req) {
        // 1. Lấy user
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new NotFoundExceptionCustom("Không tìm thấy User có Id: " + userId));

        // 2. Lấy giỏ hàng ACTIVE gần nhất hoặc tạo mới
        Optional<Cart> optionalCart = cartRepo.findFirstByUserAndStatusOrderByIdDesc(userId, CartStatus.ACTICE);
        Cart cart;
        if (optionalCart.isPresent()) {
            cart = optionalCart.get();
        } else {
            cart = new Cart();
            cart.setUser(user); // ✅ Gán user cho giỏ hàng
            cart.setCartingDate(new Date(System.currentTimeMillis()));
            cart.setOriginalPrice(0.0);
            cart.setPromotionalPrice(0.0);
            cart.setStatus(CartStatus.ACTICE);
            cart = cartRepo.save(cart);
        }

        // 3. Lấy sản phẩm & size
        Product product = productRepo.findById(req.getProductId())
                .orElseThrow(() -> new NotFoundExceptionCustom("Không tìm thấy sản phẩm có ID: " + req.getProductId()));

        Product_size productSize = null;
        if (req.getProductSizeId() != null && req.getProductSizeId() > 0) {
            productSize = productSizeRepo.findById(req.getProductSizeId())
                    .orElseThrow(() -> new NotFoundExceptionCustom("Không tìm thấy size có ID: " + req.getProductSizeId()));

            // Check size có thuộc sản phẩm
            boolean linked = productSize.getProducts().stream()
                    .anyMatch(ps -> ps.getId() == product.getId());
            if (!linked) {
                throw new BadRequestExceptionCustom("Kích thước này không thuộc sản phẩm này");
            }
        }

        // 4. Check tồn kho
        int stock = (productSize != null && productSize.getQuantity() != null) ? productSize.getQuantity()
                : (product.getQuantity() != null ? product.getQuantity() : 0);
        if (req.getQuantity() > stock) {
            throw new BadRequestExceptionCustom("Số lượng yêu cầu vượt quá tồn kho");
        }

        // 5. Chốt giá đơn vị
        Double originalUnitPrice = (productSize != null && productSize.getOriginalPrice() != null)
                ? productSize.getOriginalPrice()
                : (product.getOriginalPrice() != null ? product.getOriginalPrice() : 0.0);

        Double promoUnitPrice = (productSize != null && productSize.getPromotionalPrice() != null)
                ? productSize.getPromotionalPrice()
                : (product.getPromotionalPrice() != null ? product.getPromotionalPrice() : 0.0);

        // 6. Gộp dòng nếu đã có
        Cart_details item;
        if (productSize != null) {
            item = cartDetailRepo.findByCartAndProductAndProductSize(cart.getId(), product.getId(), productSize.getId())
                    .orElse(null);
        } else {
            item = cartDetailRepo.findByCartAndProductAndProductSizeIsNull(cart.getId(), product.getId())
                    .orElse(null);
        }

        if (item == null) {
            item = new Cart_details();
            item.setCart(cart);
            item.setProduct(product);
            item.setProductSize(productSize);
            item.setProductQuantity(req.getQuantity());
            item.setOriginalPrice(req.getQuantity() * originalUnitPrice);
            item.setPromotionalPrice(req.getQuantity() * promoUnitPrice);
        } else {
            int newQty = item.getProductQuantity() + req.getQuantity();
            item.setProductQuantity(newQty);
            item.setOriginalPrice(newQty * originalUnitPrice);
            item.setPromotionalPrice(newQty * promoUnitPrice);
        }
        cartDetailRepo.save(item);

        // 7. Tính tổng giỏ hàng
        CartTotalPrice(cart);

        // 8. Build DTO trả về
        List<Cart_details> details = cartDetailRepo.findAllByCart(cart.getId());
        List<Cart_DetailsDTO> items = details.stream().map(cd -> new Cart_DetailsDTO(
                cd.getId(),
                cd.getProduct().getId(),
                cd.getProduct().getProductname(),
                cd.getProductSize() != null ? cd.getProductSize().getId() : 0,
                cd.getProductQuantity(),
                cd.getOriginalPrice(),
                cd.getPromotionalPrice()
        )).toList();

        return new Cart_DTO(cart.getId(), items, cart.getOriginalPrice(), cart.getPromotionalPrice());
    }

    //Hàm tổng giá của Cart_Detail để gán vào Cart
    public void CartTotalPrice(Cart cart) {
        List<Cart_details> cartDetails = cartDetailRepo.findAllByCart(cart.getId());
        Double origin = 0.0;
        Double promo = 0.0;
        for (Cart_details cd : cartDetails) {
            origin += (cd.getOriginalPrice() != null) ? cd.getOriginalPrice() : 0.0;
            promo += (cd.getPromotionalPrice() != null) ? cd.getPromotionalPrice() : 0.0;
        }
        cart.setOriginalPrice(origin);
        cart.setPromotionalPrice(promo);
        cartRepo.save(cart);
    }



    //Phương thức xóa Giỏ Hàng theo ID
    @Override
    @Transactional
    public void deleteCart(int id) {
      Optional<Cart>c=cartRepo.findById(id);
      if(c.isEmpty()){
          throw new NotFoundExceptionCustom("Không tìm thấy Giỏ Hàng có Id: "+id);
      }
      Cart cart=c.get();

      if(cart.getUser()!=null){
          User user=cart.getUser();
          if(user.getCarts()!=null&&!user.getCarts().isEmpty()){
              user.getCarts().remove(cart);
              userRepo.save(user);
          }
          cart.setUser(null);
      }

      cartRepo.saveAndFlush(cart);
      cartRepo.delete(cart);
    }

    @Transactional(readOnly = true)
    @Override
    public Display_Cart_DTO findActiveCartByUserId(int userId) {
        // Lấy giỏ hàng ACTIVE gần nhất của user
        Optional<Cart> optionalCart = cartRepo.findFirstByUserAndStatusOrderByIdDesc(userId, CartStatus.ACTICE);

//        if (optionalCart.isEmpty()) {
//            throw new NotFoundExceptionCustom("Không tìm thấy giỏ hàng ACTIVE cho user có id: " + userId);
//        }

        if (optionalCart.isEmpty()) {
            // ✅ trả giỏ hàng rỗng thay vì throw NotFound
            Display_Cart_DTO emptyCart = new Display_Cart_DTO();
            emptyCart.setCartDetails(new ArrayList<>());
            return emptyCart;
        }

        Cart cart = optionalCart.get();

        // Map sang DTO
        Display_Cart_DTO dto = modelMapper.map(cart, Display_Cart_DTO.class);
        return dto;
    }




}
