import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const useBlockInfo = () => {
  const [blockInfo, setBlockInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadBlockInfo = () => {
      try {
        const lastBlock = localStorage.getItem('lastBlock');
        if (lastBlock) {
          const parsedBlock = JSON.parse(lastBlock);
          setBlockInfo(parsedBlock);
        } else {
          navigate('/dashboard');
        }
      } catch (error) {
        console.error('Error loading block info:', error);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    loadBlockInfo();
  }, [navigate]);

  const clearBlockInfo = () => {
    localStorage.removeItem('lastBlock');
    setBlockInfo(null);
  };

  const updateBlockInfo = (newInfo) => {
    const updatedInfo = { ...blockInfo, ...newInfo };
    setBlockInfo(updatedInfo);
    localStorage.setItem('lastBlock', JSON.stringify(updatedInfo));
  };

  return {
    blockInfo,
    loading,
    clearBlockInfo,
    updateBlockInfo
  };
};