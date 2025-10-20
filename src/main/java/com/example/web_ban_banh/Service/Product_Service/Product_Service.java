package com.example.web_ban_banh.Service.Product_Service;

import com.example.web_ban_banh.DTO.Product_DTO.Create.Create_ProductDTO;
import com.example.web_ban_banh.DTO.Product_DTO.Get.ProductDTO;
import com.example.web_ban_banh.DTO.Product_DTO.Get.ProductHideProductSizeDTO;
import com.example.web_ban_banh.DTO.Product_DTO.Update.Update_ProductDTO;
import com.example.web_ban_banh.DTO.Product_size_DTO.Create.Create_Product_size_DTO;
import com.example.web_ban_banh.Entity.Category;
import com.example.web_ban_banh.Entity.Product;
import com.example.web_ban_banh.Entity.Product_size;
import com.example.web_ban_banh.Exception.BadRequestEx_400.BadRequestExceptionCustom;
import com.example.web_ban_banh.Exception.NotFoundEx_404.NotFoundExceptionCustom;
import com.example.web_ban_banh.Repository.Category.Category_RepoIn;
import com.example.web_ban_banh.Repository.Product.Product_RepoIn;
import com.example.web_ban_banh.Repository.Product_size.Product_size_RepoIn;
import io.jsonwebtoken.io.IOException;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
public class Product_Service implements Product_ServiceIn {
    private Product_RepoIn productRepo;
    private Product_size_RepoIn productSizeRepo;
    private Category_RepoIn categoryRepo;
    private ModelMapper modelMapper;

    @Autowired
    public Product_Service(Product_RepoIn productRepo, Product_size_RepoIn productSizeRepo, Category_RepoIn categotyRepo, ModelMapper modelMapper) {
        this.productRepo = productRepo;
        this.productSizeRepo = productSizeRepo;
        this.categoryRepo = categotyRepo;
        this.modelMapper = modelMapper;
    }

    //Phương thức hiển thị toàn bộ sản phẩm (Sẽ hiển thị mức giá thấp nhất của sản phẩm (áp dụng với các sản phẩm có SIZE))
    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> getAllProduct(Pageable pageable) {
        Page<Product> products = productRepo.findAll(pageable);
        return products.map(product -> {
                    ProductDTO dto = modelMapper.map(product, ProductDTO.class);

                    // Kiểm tra Product có SIZE không
                    if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                        // Nếu có thì ta sẽ lấy SIZE đầu tiên của Product đó
                        Product_size minPrice = product.getProductSizes().get(0);

                        // Lặp qua tất cả các SIZE của Product đó
                        for (Product_size size : product.getProductSizes()) {
                            // Ta sẽ so sánh GIÁ tất cả các SIZE của Product đó với SIZE đầu tiên của Product đó
                            if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                                // Nếu có 1 SIZE bất kỳ có GIÁ NHỎ HƠN GIÁ của Product SIZE đầu tiên thì ta sẽ gán Product có SIZE nhỏ hơn đó vào Product có SIZE đầu tiên
                                minPrice = size;
                            }
                        }
                        //Gán lại GIÁ của cho dto
                        dto.setOriginalPrice(minPrice.getOriginalPrice());
                        dto.setPromotionalPrice(minPrice.getPromotionalPrice());
                    }
                    // Lấy số lượng Sản Phẩm
                    //Nếu có SIZE thì lấy tổng số lượng Sản Phẩm của các SIZE
                    if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                        int totalQuantity = 0;
                        for (Product_size sizeQuantity : product.getProductSizes()) {
                            totalQuantity += sizeQuantity.getQuantity();
                        }
                        dto.setQuantity(totalQuantity);
                    } else {
                        //Nếu không có SIZE nhưng số lượng gốc có thì lấy số lượng gốc
                        //Nếu không có SIZE và không có số lượng gốc thì lấy 0
                        dto.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
                    }
                    return dto;
                }
        );
    }

    //Phương thức tìm sản phẩm theo ID
    @Override
    @Transactional(readOnly = true)
    public ProductDTO findProductById(int id) {
        Optional<Product> product = productRepo.findById(id);
        if (product.isEmpty()) {
            throw new NotFoundExceptionCustom("Danh sách rỗng");
        }
        Product pro = product.get();
        ProductDTO productDTO = modelMapper.map(pro, ProductDTO.class);
        if (pro.getProductSizes() != null && !pro.getProductSizes().isEmpty()) {
            Product_size minPrice = pro.getProductSizes().get(0);
            for (Product_size size : pro.getProductSizes()) {
                if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                    minPrice = size;
                }
            }
            productDTO.setOriginalPrice(minPrice.getOriginalPrice());
            productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
        }
        if (pro.getProductSizes() != null && !pro.getProductSizes().isEmpty()) {
            int totalQuantity = 0;
            for (Product_size sizeQuantity : pro.getProductSizes()) {
                totalQuantity += sizeQuantity.getQuantity();
            }
            pro.setQuantity(totalQuantity);
        } else {
            pro.setQuantity(pro.getQuantity() != null ? pro.getQuantity() : 0);
        }
        return productDTO;
    }


    //Phương thức tìm sản phẩm theo tên sản phẩm
    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> findProductByProductName(String productname, Pageable pageable) {
        Page<Product> products = productRepo.findProductByProductNamePage(productname, pageable);
        if (products == null || products.isEmpty()) {
            throw new NotFoundExceptionCustom("Không tìm thấy Sản Phẩm " + productname + " mà bạn đang tìm");
        }
        return products.map(product -> {
                    ProductDTO productDTO = modelMapper.map(product, ProductDTO.class);

                    if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                        Product_size minPrice = product.getProductSizes().get(0);

                        for (Product_size size : product.getProductSizes()) {
                            if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                                minPrice = size;
                            }
                        }
                        productDTO.setOriginalPrice(minPrice.getOriginalPrice());
                        productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
                    }
                    // Lấy số lượng Sản Phẩm
                    //Nếu có SIZE thì lấy tổng số lượng Sản Phẩm của các SIZE
                    if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                        int totalQuantity = 0;
                        for (Product_size sizeQuantity : product.getProductSizes()) {
                            totalQuantity += sizeQuantity.getQuantity();
                        }
                        productDTO.setQuantity(totalQuantity);
                    } else {
                        //Nếu không có SIZE nhưng số lượng gốc có thì lấy số lượng gốc
                        //Nếu không có SIZE và không có số lượng gốc thì lấy 0
                        productDTO.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
                    }
                    return productDTO;
                }
        );
    }

    //Phương thức tìm sản phẩm theo khoảng giá (Dùng Query Method)
    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> findProductBetweenPriceImprove(double a, double b, Pageable pageable) {
        Page<Product> products = productRepo.findByOriginalPriceBetweenPage(a, b, pageable);

        return products.map(product -> {
                    ProductDTO productDTO = modelMapper.map(product, ProductDTO.class);
                    if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                        Product_size minPrice = product.getProductSizes().get(0);
                        for (Product_size size : product.getProductSizes()) {
                            if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                                minPrice = size;
                            }
                        }
                        productDTO.setOriginalPrice(minPrice.getOriginalPrice());
                        productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
                    }
                    // Lấy số lượng Sản Phẩm
                    //Nếu có SIZE thì lấy tổng số lượng Sản Phẩm của các SIZE
                    if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                        int totalQuantity = 0;
                        for (Product_size sizeQuantity : product.getProductSizes()) {
                            totalQuantity += sizeQuantity.getQuantity();
                        }
                        productDTO.setQuantity(totalQuantity);
                    } else {
                        //Nếu không có SIZE nhưng số lượng gốc có thì lấy số lượng gốc
                        //Nếu không có SIZE và không có số lượng gốc thì lấy 0
                        productDTO.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
                    }
                    return productDTO;
                }
        );
    }

    //Phương thức sắp xếp Tên Sản Phẩm từ Z->A
    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> zToA(Pageable pageable) {
        Page<Product> products = productRepo.zToAPage(pageable);
        return products.map(product -> {
            ProductDTO productDTO = modelMapper.map(product, ProductDTO.class);
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                Product_size minPrice = product.getProductSizes().get(0);
                for (Product_size size : product.getProductSizes()) {
                    if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                        minPrice = size;
                    }
                }
                productDTO.setOriginalPrice(minPrice.getOriginalPrice());
                productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
            }
            // Lấy số lượng Sản Phẩm
            //Nếu có SIZE thì lấy tổng số lượng Sản Phẩm của các SIZE
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                int totalQuantity = 0;
                for (Product_size sizeQuantity : product.getProductSizes()) {
                    totalQuantity += sizeQuantity.getQuantity();
                }
                productDTO.setQuantity(totalQuantity);
            } else {
                //Nếu không có SIZE nhưng số lượng gốc có thì lấy số lượng gốc
                //Nếu không có SIZE và không có số lượng gốc thì lấy 0
                productDTO.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
            }
            return productDTO;
        });
    }

    //Phương thức sắp xếp Tên Sản Phẩm từ A->Z
    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> atoZ(Pageable pageable) {
        Page<Product> products = productRepo.aToZPage(pageable);

        return products.map(product -> {
            ProductDTO productDTO = modelMapper.map(product, ProductDTO.class);
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                Product_size minPrice = product.getProductSizes().get(0);
                for (Product_size size : product.getProductSizes()) {
                    if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                        minPrice = size;
                    }
                }
                productDTO.setOriginalPrice(minPrice.getOriginalPrice());
                productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
            }
            // Lấy số lượng Sản Phẩm
            //Nếu có SIZE thì lấy tổng số lượng Sản Phẩm của các SIZE
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                int totalQuantity = 0;
                for (Product_size sizeQuantity : product.getProductSizes()) {
                    totalQuantity += sizeQuantity.getQuantity();
                }
                productDTO.setQuantity(totalQuantity);
            } else {
                //Nếu không có SIZE nhưng số lượng gốc có thì lấy số lượng gốc
                //Nếu không có SIZE và không có số lượng gốc thì lấy 0
                productDTO.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
            }
            return productDTO;
        });
    }

    //Phương thức sắp xếp Giá Gốc từ Thấp->Cao
    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> lowToHight(Pageable pageable) {
        Page<Product> products = productRepo.lowPriceToHighPricePage(pageable);
        return products.map(product->{
            ProductDTO productDTO = modelMapper.map(product, ProductDTO.class);
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                Product_size minPrice = product.getProductSizes().get(0);
                for (Product_size size : product.getProductSizes()) {
                    if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                        minPrice = size;
                    }
                }
                productDTO.setOriginalPrice(minPrice.getOriginalPrice());
                productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
            }
            // Lấy số lượng Sản Phẩm
            //Nếu có SIZE thì lấy tổng số lượng Sản Phẩm của các SIZE
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                int totalQuantity = 0;
                for (Product_size sizeQuantity : product.getProductSizes()) {
                    totalQuantity += sizeQuantity.getQuantity();
                }
                productDTO.setQuantity(totalQuantity);
            } else {
                //Nếu không có SIZE nhưng số lượng gốc có thì lấy số lượng gốc
                //Nếu không có SIZE và không có số lượng gốc thì lấy 0
                productDTO.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
            }
            return productDTO;
        });

    }

    //Phương thức sắp xếp Giá Gốc từ Cao->Thấp
    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> highToLow(Pageable pageable) {
        Page<Product> products = productRepo.highPriceToLowPricePage(pageable);

        return products.map(product->{
            ProductDTO productDTO = modelMapper.map(product, ProductDTO.class);
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                Product_size minPrice = product.getProductSizes().get(0);
                for (Product_size size : product.getProductSizes()) {
                    if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                        minPrice = size;
                    }
                }
                productDTO.setOriginalPrice(minPrice.getOriginalPrice());
                productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
            }
            // Lấy số lượng Sản Phẩm
            //Nếu có SIZE thì lấy tổng số lượng Sản Phẩm của các SIZE
            if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
                int totalQuantity = 0;
                for (Product_size sizeQuantity : product.getProductSizes()) {
                    totalQuantity += sizeQuantity.getQuantity();
                }
                productDTO.setQuantity(totalQuantity);
            } else {
                //Nếu không có SIZE nhưng số lượng gốc có thì lấy số lượng gốc
                //Nếu không có SIZE và không có số lượng gốc thì lấy 0
                productDTO.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
            }
            return productDTO;
        });
    }

    @Override
    @Transactional
    public ProductDTO createProduct(Create_ProductDTO dto) {
        try {
            Product product = new Product();
            product.setProductname(dto.getProductname());
            product.setDescription(dto.getDescribe());
            product.setSlug(dto.getSlug());
            product.setIsNew(dto.getIsNew());
            product.setProductSizes(new ArrayList<>()); // Khởi tạo danh sách rỗng

            // Xử lý ảnh
            if (dto.getImg() != null && !dto.getImg().isEmpty()) {
                Path uploadDir = Paths.get("uploads");
                if (!Files.exists(uploadDir)) {
                    Files.createDirectories(uploadDir);
                }
                String fileName = System.currentTimeMillis() + "_" + dto.getImg().getOriginalFilename();
                Path filePath = uploadDir.resolve(fileName);
                Files.copy(dto.getImg().getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
                product.setImg("/images/" + fileName);
            }

            // Xử lý danh mục (category)
            Category category = categoryRepo.findByCategoryName(dto.getCategory());
            if (category == null) {
                throw new NotFoundExceptionCustom("Không tìm thấy Thể Loại " + dto.getCategory());
            }
            product.setCategory(category);

            // Lưu Product trước để có ID
            Product savedProduct = productRepo.save(product);

            // Tạo và liên kết Product_size
            List<Product_size> productSizes = new ArrayList<>();
            if (dto.getProductSizes() != null && !dto.getProductSizes().isEmpty()) {
                for (Create_Product_size_DTO sizeDTO : dto.getProductSizes()) {
                    // Kiểm tra xem label đã tồn tại chưa
                    List<Product_size> existingSizes = productSizeRepo.findByLabel(sizeDTO.getLabel());
                    Product_size productSize;
                    if (!existingSizes.isEmpty()) {
                        // Nếu label đã tồn tại, sử dụng Product_size hiện có
                        productSize = existingSizes.get(0);
                        // Cập nhật thông tin nếu cần
                        productSize.setOriginalPrice(sizeDTO.getOriginalPrice());
                        productSize.setPromotionalPrice(sizeDTO.getPromotionalPrice());
                        productSize.setQuantity(sizeDTO.getQuantity());
                    } else {
                        // Tạo mới Product_size
                        productSize = new Product_size();
                        productSize.setLabel(sizeDTO.getLabel());
                        productSize.setOriginalPrice(sizeDTO.getOriginalPrice());
                        productSize.setPromotionalPrice(sizeDTO.getPromotionalPrice());
                        productSize.setQuantity(sizeDTO.getQuantity());
                        productSize.setProducts(new ArrayList<>());
                    }
                    // Liên kết Product_size với Product
                    productSize.getProducts().add(savedProduct);
                    productSizes.add(productSize);
                    productSizeRepo.save(productSize); // Lưu Product_size
                }
                savedProduct.setProductSizes(productSizes);
                // Lưu lại Product để cập nhật mối quan hệ
                productRepo.save(savedProduct);
            }

            // Tính giá và số lượng
            if (productSizes != null && !productSizes.isEmpty()) {
                Product_size minPrice = productSizes.get(0);
                for (Product_size size : productSizes) {
                    if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                        minPrice = size;
                    }
                }
                savedProduct.setOriginalPrice(minPrice.getOriginalPrice());
                savedProduct.setPromotionalPrice(minPrice.getPromotionalPrice());
                int totalQuantity = productSizes.stream().mapToInt(Product_size::getQuantity).sum();
                savedProduct.setQuantity(totalQuantity);
            } else {
                savedProduct.setOriginalPrice(dto.getOriginalPrice());
                savedProduct.setPromotionalPrice(dto.getPromotionalPrice());
                savedProduct.setQuantity(dto.getQuantity() != null ? dto.getQuantity() : 0);
            }

            // Lưu lại Product để đảm bảo mọi thay đổi được lưu
            Product finalProduct = productRepo.save(savedProduct);
            return convertToDTO(finalProduct);
        } catch (java.io.IOException e) {
            throw new BadRequestExceptionCustom("Lỗi khi lưu sản phẩm và ảnh: " + e.getMessage());
        }
    }

    @Override
    @Transactional
    public ProductDTO updateProduct(int id, Update_ProductDTO dto) throws java.io.IOException {
        Optional<Product> optionalProduct = productRepo.findById(id);
        if (optionalProduct.isEmpty()) {
            throw new NotFoundExceptionCustom("Không tìm thấy Sản Phẩm có ID: " + id);
        }
        Product product = optionalProduct.get();
        product.setProductname(dto.getProductname());
        product.setDescription(dto.getDescribe());
        product.setIsNew(dto.getIsNew());
        product.setSlug(dto.getSlug());

        // Cập nhật ảnh
        if (dto.getImgFile() != null && !dto.getImgFile().isEmpty()) {
            String oldImg = product.getImg() != null ? product.getImg().replace("/images/", "") : null;
            if (oldImg != null) {
                Path oldPath = Paths.get("uploads/", oldImg);
                Files.deleteIfExists(oldPath);
            }
            String fileName = System.currentTimeMillis() + "_" + dto.getImgFile().getOriginalFilename();
            Path uploadPath = Paths.get("uploads/", fileName);
            Files.copy(dto.getImgFile().getInputStream(), uploadPath, StandardCopyOption.REPLACE_EXISTING);
            product.setImg("/images/" + fileName);
        }

        // Cập nhật danh mục
        Category category = categoryRepo.findByCategoryName(dto.getCategory());
        if (category == null) {
            throw new NotFoundExceptionCustom("Không tìm thấy Thể Loại: " + dto.getCategory());
        }
        product.setCategory(category);

        // Cập nhật Product_size
        List<Product_size> existingSizes = product.getProductSizes();
        if (existingSizes != null) {
            for (Product_size size : existingSizes) {
                size.getProducts().remove(product);
                productSizeRepo.save(size);
            }
            product.getProductSizes().clear();
            productRepo.save(product); // Lưu để cập nhật bảng liên kết
        }
        List<Product_size> newSizes = new ArrayList<>();
        if (dto.getProductSizes() != null && !dto.getProductSizes().isEmpty()) {
            for (Create_Product_size_DTO sizeDTO : dto.getProductSizes()) {
                List<Product_size> existingSizesByLabel = productSizeRepo.findByLabel(sizeDTO.getLabel());
                Product_size productSize;
                if (!existingSizesByLabel.isEmpty()) {
                    productSize = existingSizesByLabel.get(0);
                    productSize.setOriginalPrice(sizeDTO.getOriginalPrice());
                    productSize.setPromotionalPrice(sizeDTO.getPromotionalPrice());
                    productSize.setQuantity(sizeDTO.getQuantity());
                } else {
                    productSize = new Product_size();
                    productSize.setLabel(sizeDTO.getLabel());
                    productSize.setOriginalPrice(sizeDTO.getOriginalPrice());
                    productSize.setPromotionalPrice(sizeDTO.getPromotionalPrice());
                    productSize.setQuantity(sizeDTO.getQuantity());
                    productSize.setProducts(new ArrayList<>());
                }
                productSize.getProducts().add(product);
                newSizes.add(productSize);
                productSizeRepo.save(productSize);
            }
            product.setProductSizes(newSizes);
        }

        // Cập nhật giá và số lượng
        if (newSizes != null && !newSizes.isEmpty()) {
            Product_size minPrice = newSizes.get(0);
            for (Product_size size : newSizes) {
                if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                    minPrice = size;
                }
            }
            product.setOriginalPrice(minPrice.getOriginalPrice());
            product.setPromotionalPrice(minPrice.getPromotionalPrice());
            int totalQuantity = newSizes.stream().mapToInt(Product_size::getQuantity).sum();
            product.setQuantity(totalQuantity);
        } else {
            product.setOriginalPrice(dto.getOriginalPrice());
            product.setPromotionalPrice(dto.getPromotionalPrice());
            product.setQuantity(dto.getQuantity() != null ? dto.getQuantity() : 0);
        }

        Product updatedProduct = productRepo.saveAndFlush(product);
        return convertToDTO(updatedProduct);
    }

    //Phương thức xóa Sản Phẩm
    @Override
    @Transactional
    public void deleteProduct(int id) {
        Optional<Product> product = productRepo.findById(id);
        if (product.isEmpty()) {
            throw new NotFoundExceptionCustom("Không tìm thấy Sản Phẩm có ID: " + id);
        }
        Product pr = product.get();

        if (pr.getProductSizes() != null && !pr.getProductSizes().isEmpty()) {
            for (Product_size productSize : pr.getProductSizes()) {
                if (productSize.getProducts() != null) {
                    productSize.getProducts().remove(pr); // Remove từ phía ProductSize
                }
                productSizeRepo.save(productSize);// Save ProductSize
            }
            pr.getProductSizes().clear();                  // Clear Collection từ phía Product
        }

        if (pr.getCategory() != null) {
            Category category = pr.getCategory();

            //Ngắt kết nối từ phía KHÔNG SỞ HỮU FK
            if (category.getProducts() != null) {
                category.getProducts().remove(pr);
                categoryRepo.save(category);
            }
            //Ngắt kết nối từ phía SỞ HỮU FK
            if (pr.getCategory() != null) {
                pr.setCategory(null);
            }
        }
        // Xóa file ảnh từ thư mục uploads/ nếu tồn tại
        if (pr.getImg() != null && !pr.getImg().isEmpty()) {
            String fileName = pr.getImg().replace("/images/", ""); // Lấy tên file từ đường dẫn
            Path imagePath = Paths.get("uploads/", fileName);
            try {
                Files.deleteIfExists(imagePath); // Xóa file nếu tồn tại
            } catch (java.io.IOException e) {
                // Log lỗi nhưng không throw để delete entity vẫn thành công
                System.err.println("Lỗi khi xóa ảnh: " + e.getMessage());
            }
        }

        productRepo.saveAndFlush(pr);

        productRepo.delete(pr);

    }
    private ProductDTO convertToDTO(Product product) {
        ProductDTO productDTO = modelMapper.map(product, ProductDTO.class);
        if (product.getProductSizes() != null && !product.getProductSizes().isEmpty()) {
            Product_size minPrice = product.getProductSizes().get(0);
            for (Product_size size : product.getProductSizes()) {
                if (size.getOriginalPrice() < minPrice.getOriginalPrice()) {
                    minPrice = size;
                }
            }
            productDTO.setOriginalPrice(minPrice.getOriginalPrice());
            productDTO.setPromotionalPrice(minPrice.getPromotionalPrice());
            int totalQuantity = product.getProductSizes().stream().mapToInt(Product_size::getQuantity).sum();
            productDTO.setQuantity(totalQuantity);
        } else {
            productDTO.setQuantity(product.getQuantity() != null ? product.getQuantity() : 0);
        }
        return productDTO;
    }
    @Override
    public Page<ProductDTO> getProductsByCategory(String categorySlug, Pageable pageable) {
        return productRepo.findByCategory_Slug(categorySlug, pageable)
                .map(this::convertToDTO);
    }
  
}
