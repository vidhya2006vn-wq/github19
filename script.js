var app = angular.module("productApp", []);

app.controller("ProductController", function ($scope) {

  $scope.categories = ["Electronics", "Fashion", "Books", "Home"];

  $scope.products = [
    { name: "Smartphone", price: 15000, category: "Electronics", image: "https://via.placeholder.com/200x150?text=Phone", description: "Latest 5G smartphone with great camera." },
    { name: "Headphones", price: 2000, category: "Electronics", image: "https://via.placeholder.com/200x150?text=Headphones", description: "Noise cancelling wireless headphones." },
    { name: "T-Shirt", price: 799, category: "Fashion", image: "https://via.placeholder.com/200x150?text=T-Shirt", description: "Comfortable cotton tee." },
    { name: "Cookbook", price: 499, category: "Books", image: "https://via.placeholder.com/200x150?text=Cookbook", description: "Recipes from around the world." },
    { name: "Sofa", price: 12000, category: "Home", image: "https://via.placeholder.com/200x150?text=Sofa", description: "Cozy and stylish living room sofa." }
  ];

  // Custom Category Filter
  $scope.categoryFilter = function (product) {
    if (!$scope.selectedCategory) return true;
    return product.category === $scope.selectedCategory;
  };

  // Open Modal
  $scope.openProduct = function (product) {
    $scope.selectedProduct = product;
  };

  // Simulate Routing to Product Detail
  $scope.goToDetails = function (product) {
    alert("Navigating to details page for: " + product.name);
  };
});
