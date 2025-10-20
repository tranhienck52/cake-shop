package com.example.web_ban_banh.Service.Address_Service;

import com.example.web_ban_banh.DTO.Address_DTO.AddressDto;
import com.example.web_ban_banh.Entity.Address;
import com.example.web_ban_banh.Entity.User;
import com.example.web_ban_banh.Repository.Address.AddressRepository;
import com.example.web_ban_banh.Repository.User.User_RepoIn;
import lombok.AllArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;
    private final User_RepoIn userRepository;
    private final ModelMapper modelMapper;

    @Override
    public Page<AddressDto> getAllAddress(Pageable pageable) {
        Pageable sortedPage = PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by("id").ascending()
        );

        return addressRepository.findAll(sortedPage)
                .map(address -> modelMapper.map(address, AddressDto.class));
    }

    @Override
    public AddressDto getAddress(int id) {
        return addressRepository.findById(id)
                .map(address -> modelMapper.map(address, AddressDto.class))
                .orElseThrow(() -> new RuntimeException("Address không tồn tại"));
    }

    @Override
    public AddressDto createAddress(AddressCreateForm form, String username) {
        // Lấy user từ username
        User user = userRepository.findByUserName(username)
                .orElseThrow(() -> new RuntimeException("User không tồn tại"));

        // Map form sang entity và gắn user
        Address address = modelMapper.map(form, Address.class);
        address.setUser(user);

        // Save vào DB
        Address saved = addressRepository.save(address);

        return modelMapper.map(saved, AddressDto.class);
    }

    @Override
    public void deleteAddress(int id) {
        addressRepository.deleteById(id);
    }
}
